import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=2070" 
              alt="Professional Dental Care" 
              className="w-full h-[700px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Experience Badge */}
          <div className="absolute -bottom-10 -right-10 z-20 bg-brand-600 text-white p-10 rounded-[3rem] shadow-2xl">
            <p className="text-5xl font-serif font-bold mb-1">15+</p>
            <p className="text-sm font-bold uppercase tracking-widest opacity-80">Years of <br /> Excellence</p>
          </div>

          {/* Decorative element */}
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-100 rounded-full -z-10 blur-3xl opacity-50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-4">About Our Clinic</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8 leading-tight">
            Our Philosophy & <br />
            <span className="text-brand-600 italic">Patient-Focused Approach</span>
          </h2>
          
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            At Playa Dental, our philosophy is simple: we treat our patients like family. We believe in a patient-focused approach where your comfort and well-being are our top priorities. Our modern clinic is designed to provide a relaxing experience while delivering the highest standard of dental care.
          </p>

          <div className="space-y-4 mb-10">
            {[
              "State-of-the-art dental technology",
              "Personalized treatment plans",
              "Comfortable and welcoming environment",
              "Commitment to clinical excellence"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={16} />
                </div>
                <span className="font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <button className="bg-slate-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">
            Read Full Biography
          </button>
        </motion.div>
      </div>
    </section>
  );
}
