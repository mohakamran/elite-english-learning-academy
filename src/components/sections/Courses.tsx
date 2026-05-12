import { motion } from "motion/react";
import { COURSES } from "@/src/lib/constants";
import { ArrowRight } from "lucide-react";

export function Courses() {
  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mb-4 block">Our Courses</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
              Programs Tailored to <br/>Your Specific <span className="text-gradient">Goals</span>
            </h2>
          </div>
          <div className="md:max-w-xs">
            <p className="text-slate-500 text-lg leading-relaxed font-medium mb-4">
              福岡・北九州の学習者向けに、英語を話す力と自信を伸ばす実践型コースを用意しています。
            </p>
            <div className="h-1 w-20 bg-indigo-600 rounded-full"/>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-1 bg-gradient-to-br from-slate-100 to-white rounded-[2rem] hover:from-indigo-600 hover:to-purple-600 transition-all duration-500 shadow-sm hover:shadow-2xl"
            >
              <div className="bg-white p-8 rounded-[1.9rem] h-full flex flex-col">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                  <course.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors tracking-tight">
                  {course.title}
                </h3>
                <div className="flex gap-2 mb-4">
                  <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded font-bold uppercase">{course.duration}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded font-bold uppercase">{course.level}</span>
                </div>
                <p className="text-slate-500 text-sm mb-6 flex-grow leading-relaxed font-medium">
                  {course.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:translate-x-2 transition-transform cursor-pointer">
                  Learn More <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 rounded-[2.5rem] overflow-hidden relative group">
           <img 
             src="https://cdn.pixabay.com/photo/2025/11/13/12/55/care-learning-9954699_1280.jpg" 
             className="w-full h-[400px] object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-700" 
             alt="Learning Environment" 
             referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-12">
              <div className="max-w-2xl">
                 <h3 className="text-3xl font-bold text-white mb-4">英語を話す自信を福岡・北九州から</h3>
                 <p className="text-white/80 text-lg font-medium leading-relaxed">
                   英語は世界への扉です。仕事、留学、海外旅行、転職のために必要な会話力を、実践的なレッスンで育てます。
                 </p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
