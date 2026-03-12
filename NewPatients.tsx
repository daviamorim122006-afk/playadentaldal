import { motion } from 'motion/react';
import { CheckCircle2, Globe, Mail, User } from 'lucide-react';

export default function NewPatients() {
  return (
    <section id="new-patients" className="py-32 bg-[#F8F9FD] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="relative inline-block">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-brand-500 mb-6">
              Attract More Top Candidates With Less Effort
            </h2>
            <motion.div 
              initial={{ rotate: 15, scale: 0 }}
              whileInView={{ rotate: 10, scale: 1 }}
              viewport={{ once: true }}
              className="absolute -top-6 -right-12 bg-accent text-brand-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg"
            >
              Get Started
            </motion.div>
          </div>
          <p className="text-slate-500 font-medium">Create your job ads in less than 5 minutes.</p>
        </div>

        <div className="relative">
          {/* Background Map Graphic */}
          <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-20">
            <Globe size={800} strokeWidth={0.5} className="text-brand-200" />
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-50 max-w-xl mx-auto lg:mx-0"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-accent rounded-full" />
                <div>
                  <p className="text-sm font-bold text-slate-800">Sandra Elliot</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">London, UK</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="text" placeholder="Full name..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand-500 transition-colors" />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="email" placeholder="Email..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand-500 transition-colors" />
                </div>
                <button className="w-full bg-brand-100 text-brand-500 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-200 transition-colors">
                  Upload CV
                </button>
                <button className="w-full btn-primary">Apply Now</button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-start gap-6">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-brand-900 shrink-0">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">User friendly recruiting software</h4>
                  <p className="text-slate-500 leading-relaxed">Attract great talent to your open roles to take your business to the next level.</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center text-white shrink-0">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">User friendly recruiting software</h4>
                  <p className="text-slate-500 leading-relaxed">Attract great talent to your open roles to take your business to the next level.</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-50 inline-block">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-brand-900">
                    <Globe size={20} />
                  </div>
                  <p className="font-bold text-slate-800">Greenish</p>
                </div>
                <div className="space-y-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Requirements</p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
                      Attract great talent to your open roles
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
                      Take your business to the next level
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
