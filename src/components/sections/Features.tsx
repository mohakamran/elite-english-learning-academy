import { motion } from "motion/react";
import { WHY_CHOOSE_US } from "@/src/lib/constants";

export function Features() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Why Choose US</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            The Smartest Way to Master English
          </h2>
          <p className="text-lg text-slate-600">
            We focus on practical skills that help you communicate in real-life situations, from business meetings to casual travel conversations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-[2rem] hover:shadow-2xl hover:shadow-blue-100 transition-all group"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
