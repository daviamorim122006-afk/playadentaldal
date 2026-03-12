import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-4">Contact Us</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8 leading-tight">
              Visit Our Modern <br /> Dental Studio
            </h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-accent text-brand-900 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/20">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">Our Location</h4>
                  <p className="text-slate-600">123 Dental Plaza, Suite 400<br />Beverly Hills, CA 90210</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-accent text-brand-900 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/20">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-1">Phone Number</h4>
                  <p className="text-slate-600">(555) 123-4567<br />(555) 987-6543</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-accent text-brand-900 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/20">
                  <Clock size={28} />
                </div>
                <div className="w-full">
                  <h4 className="text-xl font-bold text-slate-800 mb-1">Working Hours</h4>
                  <p className="text-brand-600 font-bold text-[10px] uppercase tracking-[0.2em] whitespace-nowrap overflow-x-auto pb-2">
                    Mon-Thu: 8AM-6PM • Fri: 8AM-5PM • Sat: 9AM-2PM • Sun: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {['facebook', 'instagram', 'twitter', 'linkedin'].map((social) => (
                <a 
                  key={social}
                  href="#" 
                  className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-600 hover:border-brand-600 transition-all"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current rounded-sm" />
                </a>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[600px] rounded-[4rem] overflow-hidden shadow-2xl relative"
          >
            {/* Placeholder for Google Maps */}
            <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-brand-600 mx-auto mb-4 animate-bounce" />
                <p className="text-slate-500 font-bold uppercase tracking-widest">Interactive Map Loading...</p>
              </div>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.715220365162!2d-118.40192562343847!3d34.0640635170363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc0a9507a7d3%3A0x66c8969426f8490!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1710250000000!5m2!1sen!2sus" 
              className="w-full h-full border-0 relative z-10 opacity-80 hover:opacity-100 transition-opacity"
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
