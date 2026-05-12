import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, Mail, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="blob w-[400px] h-[400px] bg-indigo-500/10 top-[-100px] right-[-100px]" />
      <div className="blob w-[300px] h-[300px] bg-purple-500/10 bottom-[-50px] left-[-50px]" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            福岡・北九州の英語学習者へ
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
            Speak English with <br />
            <span className="text-gradient">Confidence</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
            福岡・北九州で英語を話せるようになりたいあなたへ。TOEIC・IELTS・ビジネス英語・日常会話を、実践的なオンラインレッスンでサポートします。
          </p>

          <div className="flex flex-wrap gap-4 mb-6">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 h-14 text-md font-bold shadow-xl shadow-indigo-100 transition-all active:scale-95">
              <a href="#booking">Book Free Trial</a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-xl px-8 h-14 text-md bg-white border-slate-200 text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
              <a href="#contact" className="flex items-center gap-2">
                <Mail size={20} className="text-indigo-600" />
                Email Me
              </a>
            </Button>
          </div>
          <p className="text-sm text-slate-500 max-w-xl mb-10">
            現在フォームは正常に動作していません。ご予約・お問い合わせはメールでお願いします。
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              "TOEIC・IELTS対策",
              "マンツーマン英会話",
              "ビジネス英語",
              "福岡・北九州対応",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-slate-600 text-[11px] font-bold bg-white/50 px-3 py-2.5 rounded-lg border border-slate-100 shadow-sm">
                <CheckCircle2 size={14} className="text-indigo-600" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 glass rounded-[2rem] p-4 shadow-2xl">
             <img 
              src="https://cdn.pixabay.com/photo/2025/10/24/11/29/online-healthcare-courses-uk-9913952_1280.jpg" 
              alt="Professional Online English Class" 
              className="rounded-[1.5rem] w-full aspect-video object-cover shadow-inner"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow border border-slate-100">
              <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white shadow-lg">
                <Users size={24} />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">500+ Students</div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Success Story</div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl animate-float">
               <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=student${i}`} className="w-8 h-8 rounded-full border-2 border-white" alt="student" referrerPolicy="no-referrer" />
                  ))}
               </div>
               <div className="mt-2 text-[10px] font-bold text-blue-600 text-center uppercase tracking-tighter">Live Support</div>
            </div>
          </div>
          
          {/* Platform Bubbles */}
          <div className="absolute top-1/4 -right-12 space-y-4">
            {[
              { id: 'zoom', icon: 'https://www.vectorlogo.zone/logos/zoomus/zoomus-icon.svg' },
              { id: 'skype', icon: 'https://www.vectorlogo.zone/logos/skype/skype-icon.svg' },
              { id: 'line', icon: 'https://www.vectorlogo.zone/logos/line/line-icon.svg' },
              { id: 'google_meet', icon: 'https://www.gstatic.com/images/branding/product/1x/meet_2020q4_48dp.png' }
            ].map((p, i) => (
              <motion.div 
                key={p.id}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                className="w-12 h-12 bg-white rounded-xl shadow-lg border border-slate-100 flex items-center justify-center p-2.5"
              >
                <img src={p.icon} alt={p.id} referrerPolicy="no-referrer" className="w-full h-full object-contain" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
