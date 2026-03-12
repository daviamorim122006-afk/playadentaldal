import { motion } from 'motion/react';
import { ArrowRight, Star, Play, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#F8F9FD]">
      {/* Background Gradients */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[60%] bg-brand-100/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[50%] bg-accent/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white border border-slate-100 px-4 py-2 rounded-full shadow-sm mb-8"
          >
            <span className="badge-accent">New</span>
            <span className="text-sm font-semibold text-slate-600">Digital Smile Design now available</span>
          </motion.div>
          
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-brand-500 leading-[1.05] mb-8">
            Advanced dental <br />
            software for <br />
            <span className="relative">
              perfect smiles
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-2 left-0 h-3 bg-accent/40 -z-10 rounded-full"
              />
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-12 max-w-lg leading-relaxed font-medium">
            Experience the future of dentistry with our AI-powered diagnostics and personalized treatment planning.
          </p>
          
          <div className="flex flex-wrap gap-5">
            <button className="btn-primary flex items-center gap-3">
              Get Started Free
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-50 rounded-full flex items-center justify-center text-brand-500">
                <Play size={14} fill="currentColor" />
              </div>
              Learn more
            </button>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-200/60 flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand-500" size={20} />
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">No Credit Card</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand-500" size={20} />
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Cancel Anytime</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Main Hero Image with Bento-style cards around it */}
          <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white">
            <img 
              src="https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?auto=format&fit=crop&q=80&w=2070" 
              alt="Dental Clinic" 
              className="w-full h-[650px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating Performance Card */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 z-20 bg-white p-6 rounded-[2.5rem] shadow-2xl border border-slate-50 min-w-[280px]"
          >
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-bold text-slate-800">Performance</h4>
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/p${i}/50/50`} alt="user" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ delay: 1.5, duration: 1 }}
                  className="h-full bg-brand-500"
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase">Patient Satisfaction</span>
                <span className="text-sm font-bold text-brand-500">98.2%</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Stats Card */}
          <motion.div 
            animate={{ x: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-12 -left-16 z-20 bg-accent p-8 rounded-[2.5rem] shadow-2xl min-w-[200px]"
          >
            <p className="text-brand-900/60 text-xs font-bold uppercase tracking-widest mb-2">Total Patients</p>
            <p className="text-4xl font-serif font-bold text-brand-900">1.2m+</p>
            <div className="mt-4 w-10 h-10 bg-brand-900 rounded-full flex items-center justify-center text-accent">
              <Star size={20} fill="currentColor" />
            </div>
          </motion.div>

          {/* Floating User Card */}
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 -left-20 z-20 bg-white p-5 rounded-3xl shadow-xl border border-slate-50 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-100 overflow-hidden">
              <img src="https://picsum.photos/seed/dentist/100/100" alt="Doctor" referrerPolicy="no-referrer" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Dr. Sarah Elliot</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lead Surgeon</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center text-brand-500 ml-2">
              <CheckCircle2 size={16} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
