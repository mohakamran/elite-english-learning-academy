import { motion } from "motion/react";
import { GraduationCap, MapPin, Award, Globe } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative"
        >
          <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden shadow-2xl relative z-10 border-4 border-white">
            <img 
              src="https://kamranweb.vercel.app/gallary/1.jpg" 
              alt="Muhammad Kamran - English Instructor" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="blob w-64 h-64 bg-indigo-600/20 -bottom-10 -right-10" />
          
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl shadow-xl z-20 max-w-[280px] border border-slate-200">
            <div className="flex items-center gap-2 mb-2 font-bold text-indigo-600 uppercase tracking-widest text-[10px]">
              <Award size={14} /> Certified Instructor
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-1">Muhammad Kamran</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">Experienced English and IT instructor helping learners achieve their professional goals.</p>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mb-4 block">About the Instructor</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
            福岡・北九州で英語を話す自信をつくる
            <span className="text-gradient">マンツーマンレッスン</span>
          </h2>
          <div className="space-y-6 text-lg text-slate-500 leading-relaxed font-medium">
            <p>
              Muhammad Kamran is an English instructor with 3 years of experience teaching English for Japanese learners in Kitakyushu and Fukuoka. He specializes in practical speaking practice that helps students gain real confidence.
            </p>
            <p>
              Based in <strong>Kitakyushu, Japan</strong>, I understand the local needs of Japanese learners. Lessons focus on everyday English, business communication, and speaking with confidence in real situations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-12">
            {[
              { icon: MapPin, label: "Location", value: "Kitakyushu / Fukuoka" },
              { icon: GraduationCap, label: "Experience", value: "3+ Years Teaching" },
              { icon: Globe, label: "Courses", value: "English & IT" },
              { icon: Award, label: "Focus", value: "Speaking Confidence" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <item.icon size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1">{item.label}</div>
                  <div className="text-slate-800 font-bold text-sm">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
