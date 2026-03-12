import { motion } from 'motion/react';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 overflow-hidden">
      {/* Editorial Style - Recipe 2 */}
      <div className="max-w-[1600px] mx-auto px-6">
        <motion.div 
          initial={{ scale: 2, y: -100, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="title-wrapper mb-24"
        >
          <h1 className="text-[20vw] font-black leading-[0.8] uppercase tracking-tighter text-[#F27D26]">
            Services
          </h1>
          <div className="flex justify-between items-start mt-4">
            <span className="meta-label">ESTABLISHED 2026</span>
            <span className="meta-label max-w-xs text-right">PREMIUM DENTAL SOLUTIONS FOR THE MODERN INDIVIDUAL</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-24 mb-48">
          <div className="space-y-32">
            {[
              { id: "01", title: "Cosmetic", desc: "Redefining aesthetics through precision engineering and artistic vision." },
              { id: "02", title: "Restorative", desc: "Rebuilding foundation and function with advanced biocompatible materials." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="group cursor-pointer"
              >
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-[#F27D26] font-bold text-xl">{item.id}</span>
                  <h2 className="text-8xl font-black uppercase group-hover:italic transition-all">{item.title}</h2>
                </div>
                <p className="text-2xl text-white/40 max-w-md leading-tight group-hover:text-white transition-colors">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="relative">
            <motion.div 
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="sticky top-40"
            >
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000" 
                alt="Service Visual" 
                className="w-full aspect-[3/4] object-cover rounded-2xl grayscale brightness-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-2 border-[#F27D26] m-8 rounded-xl pointer-events-none" />
            </motion.div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-24 pb-48">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              "Preventive Care", "Oral Surgery", "Orthodontics", 
              "Pediatric Care", "Emergency", "Implants"
            ].map((service, i) => (
              <div key={i} className="group">
                <h3 className="text-4xl font-black uppercase mb-4 group-hover:text-[#F27D26] transition-colors">{service}</h3>
                <div className="h-1 w-0 bg-[#F27D26] group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .meta-label {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          opacity: 0.5;
        }
        .title-wrapper {
          transform: skewX(-5deg);
        }
      `}} />
    </div>
  );
}
