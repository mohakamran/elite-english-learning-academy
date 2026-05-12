import { motion } from "motion/react";
import { PLATFORMS } from "@/src/lib/constants";
import { Card, CardContent } from "@/components/ui/card";

export function Platforms() {
  return (
    <section id="platforms" className="py-24 relative overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-indigo-600/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mb-4 block">Flexibility First</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Learn on Your Terms
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed font-medium">
            Choose your favorite platform for a comfortable and focused learning experience. Optimized for all devices.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLATFORMS.map((platform, i) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="glass p-8 flex flex-col items-center text-center h-full hover:shadow-2xl hover:shadow-indigo-100 transition-all border border-slate-200/50">
                <div className="w-16 h-16 bg-white rounded-2xl p-3 mb-6 shadow-md border border-slate-100 group-rotate-3">
                  <img src={platform.icon} alt={platform.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">{platform.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{platform.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60">
           <span className="text-white text-sm font-medium tracking-widest uppercase italic">Optimized for Mobile & Desktop Learning</span>
        </div>
      </div>
    </section>
  );
}
