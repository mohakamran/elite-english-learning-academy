import { motion } from "motion/react";
import { Mail, Phone, MapPin, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setIsSuccess(true);
        if (result.mock) {
          toast.warning(result.message);
        } else {
          toast.success("Message sent successfully!");
        }
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        toast.error(result.message || "Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
              Ready to Start Your <br/>
              <span className="text-gradient">English Journey?</span>
            </h2>
            <p className="text-lg text-slate-500 mb-6 leading-relaxed">
              福岡・北九州の英語学習者へ。今すぐ英語を話す自信をつけたい方は、以下のメールアドレスまでご連絡ください。
            </p>
            <p className="text-sm text-amber-700 bg-amber-100 p-4 rounded-2xl mb-8 border border-amber-200">
              ご注意: 現在、フォーム送信には不具合があります。確実にご連絡いただくには、メールでお問い合わせください。
            </p>

            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email", value: "mohammadkamran1515@gmail.com", href: "mailto:mohammadkamran1515@gmail.com" },
                { icon: Phone, label: "Phone", value: "+81 70-8583-4361", href: "tel:+817085834361" },
                { icon: MapPin, label: "Location", value: "Kitakyushu, Fukuoka, Japan", href: "#" },
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href}
                  className="flex gap-6 items-center group"
                >
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 border border-slate-100 shadow-sm">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1">{item.label}</div>
                    <div className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors tracking-tight">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-12 pt-12 border-t border-slate-200">
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-[10px]">Direct Connection</h4>
              <p className="text-slate-500 font-medium mb-4">福岡・北九州の受講者を優先して対応します。まずはメールでお気軽にお問い合わせください。</p>
              <div className="flex flex-wrap gap-4">
                <Button className="rounded-xl h-12 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-100 transition-all active:scale-95">
                  <a href="mailto:mohammadkamran1515@gmail.com">Email Me Directly</a>
                </Button>
              </div>
            </div>
          </div>

          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="glass p-8 md:p-12 shadow-2xl relative border border-white/20"
          >
            <div className="blob w-32 h-32 bg-indigo-600/10 top-0 right-0" />
            <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Send an Inquiry</h3>
            
            {isSuccess ? (
              <div className="py-12 text-center animate-in fade-in zoom-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h4>
                <p className="text-slate-500 font-medium">Thank you for your message. I'll get back to you shortly.</p>
                <Button variant="outline" className="mt-8 rounded-xl" onClick={() => setIsSuccess(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <Label htmlFor="c-name" className="text-[10px] font-bold uppercase text-slate-400">Name</Label>
                    <Input id="c-name" {...register("name")} placeholder="Tanaka Yuki" className="h-12 rounded-xl bg-white/50 border-slate-200" />
                    {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-email" className="text-[10px] font-bold uppercase text-slate-400">Email</Label>
                    <Input id="c-email" {...register("email")} placeholder="contact@example.com" className="h-12 rounded-xl bg-white/50 border-slate-200" />
                    {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="c-message" className="text-[10px] font-bold uppercase text-slate-400">Message</Label>
                  <Textarea id="c-message" {...register("message")} placeholder="How can I help you?" className="min-h-[120px] rounded-xl bg-white/50 border-slate-200" />
                  {errors.message && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{errors.message.message}</p>}
                </div>
                <Button 
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-xl shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-2" 
                  type="submit"
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
