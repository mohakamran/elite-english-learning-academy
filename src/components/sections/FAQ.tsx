import { motion } from "motion/react";
import { FAQS } from "@/src/lib/constants";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="mb-12">
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mb-4 block">Common Questions</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              FAQ
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
              Got questions? I have answers. Here are some of the most common things students ask about our English and IT courses.
            </p>
          </div>

          <Accordion className="w-full space-y-4">
            {FAQS.map((faq, i) => (
              <AccordionItem 
                key={i} 
                value={`item-${i}`}
                className="glass px-8 border border-slate-200/50 shadow-sm rounded-2xl overflow-hidden"
              >
                <AccordionTrigger className="text-lg font-bold text-slate-900 hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-md leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative hidden lg:block"
        >
          <div className="glass p-4 rounded-[2rem] shadow-2xl relative z-10 rotate-3">
             <img 
               src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop" 
               alt="Group learning" 
               className="rounded-[1.5rem] w-full h-[500px] object-cover"
               referrerPolicy="no-referrer"
             />
          </div>
          <div className="blob w-80 h-80 bg-indigo-600/10 -top-20 -right-20" />
          <div className="blob w-60 h-60 bg-purple-600/10 -bottom-10 -left-10" />
        </motion.div>
      </div>
    </section>
  );
}
