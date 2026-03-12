import { motion } from 'motion/react';
import { Shield, Sparkles, Heart, Smile, Activity, Zap, ArrowRight } from 'lucide-react';

const services = [
  {
    title: "Build compelling job ads",
    description: "Get expert advice on how to attract more top candidates.",
    icon: Shield,
    color: "bg-brand-500 text-white",
    size: "lg:col-span-1 lg:row-span-2",
    dark: true
  },
  {
    title: "Promote your ads on 250+ job search sites",
    description: "Just one click and promote your ads.",
    icon: Sparkles,
    color: "bg-white text-brand-500",
    size: "lg:col-span-1 lg:row-span-1",
    dark: false
  },
  {
    title: "Promote your ad on 250+ job search sites",
    description: "Get expert advice on how to attract more top candidates.",
    icon: Heart,
    color: "bg-white text-brand-500",
    size: "lg:col-span-1 lg:row-span-2",
    dark: false
  },
  {
    title: "Promote your ads on 250+ job search sites",
    description: "Get expert advice on how to attract more top candidates.",
    icon: Smile,
    color: "bg-white text-brand-500",
    size: "lg:col-span-1 lg:row-span-1",
    dark: false
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <span className="text-4xl md:text-6xl font-serif font-bold text-brand-500 leading-tight">
                User-Friendly Recruiting software that delivers immediate results
              </span>
              <motion.div 
                initial={{ rotate: -15, scale: 0 }}
                whileInView={{ rotate: -10, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -top-10 -left-10 bg-accent text-brand-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg"
              >
                How we work
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Large Dark Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 lg:row-span-2 bg-brand-500 rounded-[3rem] p-10 text-white flex flex-col justify-between shadow-2xl shadow-brand-500/20"
          >
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                <Shield size={24} />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-6">Build compelling job ads</h3>
              <p className="text-brand-100/80 leading-relaxed mb-8">Get expert advice on how to attract more top candidates.</p>
              <button className="flex items-center gap-2 font-bold text-sm group">
                Learn More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="mt-12 bg-white/5 rounded-[2rem] p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-200">UI - UX Designer</span>
                <span className="text-[10px] text-brand-300">12 March</span>
              </div>
              <div className="flex gap-2">
                <div className="h-2 w-16 bg-accent rounded-full" />
                <div className="h-2 w-12 bg-white/20 rounded-full" />
              </div>
            </div>
          </motion.div>

          {/* Top Right Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1 bg-slate-50 rounded-[3rem] p-10 flex flex-col justify-between border border-slate-100"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-500"><Zap size={18} /></div>
              <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-500"><Activity size={18} /></div>
              <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-500"><Smile size={18} /></div>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-brand-500 mb-4">Promote your ads on 250+ job search sites</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">Just one click and promote your ads.</p>
              <button className="btn-primary !py-3 !px-6 !text-sm">Learn More</button>
            </div>
          </motion.div>

          {/* Middle Right Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 lg:row-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-brand-50 text-brand-500 rounded-2xl flex items-center justify-center mb-8">
                <Sparkles size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-500 mb-6">Promote your ad on 250+ job search sites</h3>
              <p className="text-slate-500 leading-relaxed mb-8">Get expert advice on how to attract more top candidates.</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                  <img src="https://picsum.photos/seed/a1/50/50" alt="user" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Austin Arthur</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Paris, France</p>
                </div>
              </div>
              <button className="w-full btn-secondary !py-3 !text-sm">Learn More</button>
            </div>
          </motion.div>

          {/* Bottom Middle Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1 bg-brand-50 rounded-[3rem] p-10 border border-brand-100"
          >
            <h3 className="text-2xl font-serif font-bold text-brand-500 mb-4">Promote your ads on 250+ job search sites</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">Get expert advice on how to attract more top candidates.</p>
            <button className="btn-secondary !bg-white !py-3 !px-6 !text-sm">Learn More</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
