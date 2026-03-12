import { motion } from 'motion/react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a] pt-32 font-serif">
      {/* Warm Organic - Recipe 6 */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-7xl font-light mb-8 leading-tight">Let's start a <br /><span className="italic">conversation.</span></h1>
            <p className="text-xl text-[#5A5A40] mb-12 leading-relaxed max-w-md">
              Whether you have a question or are ready to book your first visit, 
              we're here to listen and guide you.
            </p>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#5A5A40] font-sans font-bold mb-2">Location</h4>
                <p className="text-2xl">123 Dental Plaza, Dallas, TX</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#5A5A40] font-sans font-bold mb-2">Phone</h4>
                <p className="text-2xl">(555) 123-4567</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#5A5A40] font-sans font-bold mb-2">Email</h4>
                <p className="text-2xl">hello@playadental.com</p>
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <div className="card bg-white p-12 rounded-[48px] shadow-xl shadow-[#5A5A40]/5">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#5A5A40] font-sans font-bold">Your Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-[#5A5A40]/20 py-2 focus:outline-none focus:border-[#5A5A40] transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#5A5A40] font-sans font-bold">Email Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-[#5A5A40]/20 py-2 focus:outline-none focus:border-[#5A5A40] transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#5A5A40] font-sans font-bold">How can we help?</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-[#5A5A40]/20 py-2 focus:outline-none focus:border-[#5A5A40] transition-colors resize-none" />
                </div>
                <button className="olive-button w-full text-lg font-sans font-bold uppercase tracking-widest">
                  Send Message
                </button>
              </form>
            </div>
            
            {/* Pill Image */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="absolute -bottom-16 -right-16 w-48 hidden lg:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=400" 
                alt="Dr. Sarah" 
                className="pill-image w-full shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>

        <div className="border-t border-[#5A5A40]/10 pt-24 pb-32">
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { day: "Monday", hours: "8am - 6pm" },
              { day: "Tuesday", hours: "8am - 6pm" },
              { day: "Wednesday", hours: "8am - 6pm" },
              { day: "Thursday", hours: "8am - 6pm" },
              { day: "Friday", hours: "8am - 4pm" },
              { day: "Saturday", hours: "9am - 2pm" }
            ].map((item, i) => (
              <div key={i}>
                <p className="text-sm font-sans font-bold uppercase tracking-widest text-[#5A5A40] mb-1">{item.day}</p>
                <p className="text-xl">{item.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .olive-button {
          background-color: #5A5A40;
          color: white;
          border-radius: 9999px;
          padding: 20px 40px;
          transition: all 0.3s ease;
        }
        .olive-button:hover {
          background-color: #4A4A30;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(90, 90, 64, 0.2);
        }
        .pill-image {
          border-radius: 9999px;
          aspect-ratio: 3/4;
          object-fit: cover;
        }
      `}} />
    </div>
  );
}
