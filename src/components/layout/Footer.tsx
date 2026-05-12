import { Globe, Instagram, Facebook, MessageSquare, MapPin, Award, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/src/lib/constants";

export function Footer() {
  return (
    <footer className="relative bg-slate-900 pt-24 pb-12 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent opacity-5" />
      <div className="blob w-96 h-96 bg-indigo-600/20 -bottom-20 -left-20" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                E
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl text-white tracking-tight">
                  Elite English <span className="text-indigo-400">Academy</span>
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Kitakyushu, Fukuoka, Japan</span>
              </div>
            </a>
            <p className="text-slate-400 leading-relaxed font-medium">
              Elite English Learning Academy empowers Japanese professionals and students with world-class English practice and IT communication expertise.
              <br/>
              <span className="text-slate-500 mt-2 block italic text-sm">北九州から世界へ、あなたの英語力をサポートします。</span>
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, MessageSquare].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 transition-all cursor-pointer">
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Quick Links / リンク</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-400 hover:text-indigo-400 transition-colors font-medium flex items-center gap-2 group">
                    {link.name}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Contact / お問い合わせ</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">WhatsApp / Chat</div>
                  <div className="text-white font-bold">+81 70-8583-4361</div>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Base Location</div>
                  <div className="text-white font-bold">Kitakyushu, Fukuoka</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
             <div className="glass p-8 rounded-3xl border border-white/5 bg-white/5 shadow-2xl">
                <h4 className="text-white font-bold mb-4">Start Your Journey</h4>
                <p className="text-slate-400 text-sm mb-6 font-medium">Ready to take the first step towards fluency? Book your free trial today.</p>
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-bold uppercase mb-1 tracking-widest">Trial Rate</span>
                    <span className="font-bold text-white text-2xl">Free <span className="text-sm font-normal text-slate-500">/ 20 min</span></span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-bold uppercase mb-1 tracking-widest">Hourly Rate</span>
                    <span className="font-bold text-white text-2xl">¥1,500 <span className="text-sm font-normal text-slate-500">/ hr</span></span>
                  </div>
                </div>
                <a href="#booking" className="mt-8 block w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-center font-bold shadow-lg transition-all active:scale-95">
                  Book Free Trial
                </a>
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} Elite English Conversation. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-500">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
