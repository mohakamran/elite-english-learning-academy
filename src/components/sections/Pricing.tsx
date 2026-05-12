import { motion } from "motion/react";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/src/lib/constants";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-[10px] mb-4 block">Pricing Plans</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Transparent Pricing
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Choose the pace that works best for your goals and budget. All plans include 1-on-1 personalized sessions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                "relative group glass p-8 transition-all hover:shadow-2xl hover:shadow-indigo-100 border border-slate-200/50",
                plan.popular ? "bg-white ring-1 ring-indigo-500 shadow-xl" : "bg-white/40"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold uppercase px-4 py-1.5 rounded-full tracking-widest shadow-xl">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 text-xs font-medium">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-slate-600 text-sm">
                    <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 shrink-0">
                      <Check size={14} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "default" : "outline"}
                className={cn(
                  "w-full h-12 rounded-xl font-bold transition-all",
                  plan.popular ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                )}
              >
                <a href="#booking">{plan.cta}</a>
              </Button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <p className="text-slate-500 text-xs">
             * All payments are processed securely. No hidden fees. <br className="md:hidden" />
             <a href="#contact" className="text-indigo-600 font-bold underline underline-offset-4 ml-1">Have questions? Contact us</a>
           </p>
        </div>
      </div>
    </section>
  );
}
