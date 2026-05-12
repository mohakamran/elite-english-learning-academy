import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { toast } from "sonner";
import { bookingSchema, type BookingValues } from "@/src/lib/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Calendar as CalendarIcon, Loader2, Send } from "lucide-react";

export function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      platform: "Zoom",
      level: "Beginner",
      packet: "Hourly Plan",
    },
  });

  const onSubmit = async (data: BookingValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/book-class", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (result.success) {
        toast.success(result.message);
        reset();
      } else {
        toast.error(result.message || "Something went wrong.");
      }
    } catch (error) {
      toast.error("Failed to connect to the server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="glass p-8 md:p-16 shadow-2xl relative overflow-hidden"
        >
          {/* Decorative Blobs */}
          <div className="blob w-[300px] h-[300px] bg-indigo-600/10 top-[-100px] right-[-100px]" />
          <div className="blob w-[200px] h-[200px] bg-purple-600/10 bottom-[-50px] left-[-50px]" />

          <div className="absolute top-0 right-0 p-8 opacity-10 font-bold text-7xl select-none hidden md:block">BOOK</div>

          <div className="relative z-10 mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">無料体験レッスンを予約する</h2>
            <p className="text-slate-500 max-w-xl mb-3">
              北九州・福岡の英語学習者向け。まずは30分の無料トライアルで話す力を体験してください。
            </p>
            <p className="text-sm text-amber-700 bg-amber-100 p-4 rounded-2xl inline-block border border-amber-200">
              重要: 現在フォームは正常に送信できません。ご予約・お問い合わせはメールでお願いします。
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 grid md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-[10px] font-bold uppercase text-slate-400">Full Name</Label>
              <Input 
                id="name" 
                placeholder="e.g. Tanaka Yuki" 
                className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl focus:ring-2 focus:ring-indigo-500" 
                {...register("name")} 
              />
              {errors.name && <p className="text-red-500 text-[10px] uppercase font-bold mt-1">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-[10px] font-bold uppercase text-slate-400">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="contact@example.com" 
                className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl focus:ring-2 focus:ring-indigo-500" 
                {...register("email")} 
              />
              {errors.email && <p className="text-red-500 text-[10px] uppercase font-bold mt-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-[10px] font-bold uppercase text-slate-400">Phone / WhatsApp (Optional)</Label>
              <Input 
                id="phone" 
                placeholder="+81 70-XXXX-XXXX" 
                className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl focus:ring-2 focus:ring-indigo-500" 
                {...register("phone")} 
              />
              {errors.phone && <p className="text-red-500 text-[10px] uppercase font-bold mt-1">{errors.phone.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="country" className="text-[10px] font-bold uppercase text-slate-400">Country (Optional)</Label>
              <Input 
                id="country" 
                placeholder="e.g. Japan" 
                className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl focus:ring-2 focus:ring-indigo-500" 
                {...register("country")} 
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="time" className="text-[10px] font-bold uppercase text-slate-400">Preferred Lesson Time (Optional)</Label>
              <Input 
                id="time" 
                placeholder="e.g. Weekdays after 6pm JST" 
                className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl focus:ring-2 focus:ring-indigo-500" 
                {...register("time")} 
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase text-slate-400">Preferred Platform</Label>
              <Select onValueChange={(v) => setValue("platform", v as any)}>
                <SelectTrigger className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl">
                  <SelectValue placeholder="Choose Platform" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 rounded-xl">
                  <SelectItem value="Zoom">Zoom</SelectItem>
                  <SelectItem value="Skype">Skype</SelectItem>
                  <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                  <SelectItem value="LINE">LINE</SelectItem>
                  <SelectItem value="Google Meet">Google Meet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase text-slate-400">Current Level</Label>
              <Select onValueChange={(v) => setValue("level", v as any)}>
                <SelectTrigger className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl">
                  <SelectValue placeholder="Current Level" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 rounded-xl">
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                  <SelectItem value="IELTS">IELTS Prep</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[10px] font-bold uppercase text-slate-400">Course Plan</Label>
              <Select onValueChange={(v) => setValue("packet", v as any)}>
                <SelectTrigger className="bg-white/50 border-slate-200 text-slate-900 h-12 rounded-xl">
                  <SelectValue placeholder="Select Plan" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 rounded-xl">
                  <SelectItem value="Hourly Plan">Hourly Plan (¥1,500)</SelectItem>
                  <SelectItem value="Weekly Plan">Weekly Plan (¥6,000)</SelectItem>
                  <SelectItem value="Monthly Plan">Monthly Plan (¥24,000)</SelectItem>
                </SelectContent>
              </Select>
              {errors.packet && <p className="text-red-500 text-[10px] uppercase font-bold mt-1">{errors.packet.message}</p>}
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <Label htmlFor="message" className="text-[10px] font-bold uppercase text-slate-400">Learning Goals (Optional)</Label>
              <Textarea 
                id="message" 
                placeholder="Briefly describe your goals..." 
                className="bg-white/50 border-slate-200 text-slate-900 min-h-[100px] rounded-xl focus:ring-2 focus:ring-indigo-500" 
                {...register("message")} 
              />
            </div>

            <div className="md:col-span-2 mt-4">
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full h-14 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "Secure Your Slot"
                )}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
