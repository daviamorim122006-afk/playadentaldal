import { motion } from 'motion/react';
import { Calendar, Clock, User, Mail, MessageSquare } from 'lucide-react';

export default function Appointment() {
  return (
    <section id="appointment" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[4rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 bg-brand-600 text-white">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              Ready to Start Your <br /> Journey to a <span className="italic">Perfect Smile?</span>
            </h2>
            <p className="text-white/80 text-lg mb-12 leading-relaxed">
              Book your initial consultation today. Our team will perform a 
              comprehensive exam and discuss your dental goals with you.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Calendar className="text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Easy Booking</h4>
                  <p className="text-white/60">Choose a time that works for you with our online scheduler.</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Fast Response</h4>
                  <p className="text-white/60">We'll confirm your appointment within 24 hours.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 p-12 lg:p-20">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">Service Interested In</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all appearance-none cursor-pointer">
                  <option>General Checkup</option>
                  <option>Cosmetic Dentistry</option>
                  <option>Orthodontics</option>
                  <option>Pediatric Care</option>
                  <option>Oral Surgery</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">Message (Optional)</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 text-slate-400" size={18} />
                  <textarea 
                    placeholder="Tell us about your dental concerns..."
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all resize-none"
                  ></textarea>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand-600 text-white py-5 rounded-2xl text-lg font-bold hover:bg-brand-700 transition-all shadow-xl shadow-brand-600/20"
              >
                Book My Appointment
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
