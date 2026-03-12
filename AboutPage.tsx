import { motion } from 'motion/react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f5f2ed] text-[#1a1a1a] pt-32 font-serif">
      {/* Luxury / Prestige - Recipe 12 */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="vertical-text text-[#1a1a1a]/40 mb-8 block">EST. 2026</span>
            <h1 className="text-8xl font-light leading-tight mb-8">
              A New Era of <br />
              <span className="italic">Dental Excellence.</span>
            </h1>
            <p className="text-xl leading-relaxed text-[#1a1a1a]/70 mb-12 font-sans">
              Playa Dental was founded on the belief that oral health is the gateway to overall well-being. 
              We've stripped away the clinical coldness of traditional dentistry to create a space that 
              honors both science and the human spirit.
            </p>
            <div className="nav-grid border-t border-[#1a1a1a]/20">
              <div className="nav-item">Our Philosophy</div>
              <div className="nav-item">Clinical Rigor</div>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="oval-mask overflow-hidden aspect-[4/5]"
            >
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Clinic" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-12 -left-12 bg-white p-8 rounded-2xl shadow-2xl max-w-xs font-sans">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Our Mission</h3>
              <p className="text-sm text-[#1a1a1a]/60">To provide transformative dental care through innovation, empathy, and uncompromising quality.</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-16 py-24 border-t border-[#1a1a1a]/10">
          {[
            { title: "Innovation", desc: "Utilizing the latest in digital imaging and minimally invasive techniques." },
            { title: "Comfort", desc: "Every touchpoint is designed to reduce anxiety and promote relaxation." },
            { title: "Integrity", desc: "Transparent pricing and evidence-based treatment plans you can trust." }
          ].map((item, i) => (
            <div key={i}>
              <h2 className="text-3xl font-light mb-4 italic">{item.title}</h2>
              <p className="text-[#1a1a1a]/60 font-sans leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-size: 12px;
          font-weight: 700;
        }
        .nav-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .nav-item {
          padding: 24px 0;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 600;
          border-right: 1px solid rgba(26, 26, 26, 0.1);
        }
        .nav-item:last-child {
          border-right: none;
          padding-left: 24px;
        }
        .oval-mask {
          border-radius: 50% 50% 0 0 / 40% 40% 0 0;
        }
      `}} />
    </div>
  );
}
