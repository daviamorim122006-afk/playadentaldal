import { motion } from 'motion/react';

export default function BoatPage() {
  return (
    <div className="min-h-screen bg-white text-black pt-32 overflow-hidden">
      {/* Brutalist Style - Recipe 5 */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end border-b-4 border-black pb-8 mb-12">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest bg-[#00FF00] px-2 py-1">Project 02</span>
            <h1 className="text-[12vw] font-black leading-[0.8] uppercase mt-4 font-serif">The Boat</h1>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xl font-bold">DALLAS / TEXAS</p>
            <p className="text-sm opacity-60">EST. 2026</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-0 border-4 border-black">
          <div className="lg:col-span-4 border-r-4 border-black p-12 bg-[#00FF00]">
            <div className="big-number font-black text-8xl mb-8">01</div>
            <h3 className="text-3xl font-bold uppercase mb-6">Mobile Clinic</h3>
            <p className="text-lg leading-tight font-medium">
              OUR CUSTOM-BUILT DENTAL BOAT BRINGS WORLD-CLASS CARE TO THE WATERFRONT. 
              NO TRAFFIC. NO STRESS. JUST THE HORIZON.
            </p>
          </div>
          
          <div className="lg:col-span-8 p-0 overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200" 
              alt="Boat Clinic" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="bg-black text-[#00FF00] px-12 py-6 text-2xl font-black uppercase transform -rotate-3">
                Book the Boat
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 overflow-hidden border-y-4 border-black py-4">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-4xl font-black uppercase mx-8">
                Playa Dental Boat • Waterfront Care • No Stress • 
              </span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border-x-4 border-b-4 border-black">
          {[
            { title: "Navigation", desc: "GPS-TRACKED APPOINTMENTS" },
            { title: "Power", desc: "SOLAR-POWERED EQUIPMENT" },
            { title: "Waste", desc: "ZERO-EMISSION FILTRATION" }
          ].map((item, i) => (
            <div key={i} className="p-12 border-r-4 last:border-r-0 border-black hover:bg-black hover:text-[#00FF00] transition-colors">
              <h4 className="text-xs font-bold uppercase mb-2">{item.title}</h4>
              <p className="text-2xl font-black">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}} />
    </div>
  );
}
