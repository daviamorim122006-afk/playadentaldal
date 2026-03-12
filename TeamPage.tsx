import { motion } from 'motion/react';

export default function TeamPage() {
  const team = [
    { id: "01", name: "Dr. Sarah Chen", role: "Cosmetic Specialist", image: "https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=800" },
    { id: "02", name: "Dr. Marcus Thorne", role: "Oral Surgeon", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800" },
    { id: "03", name: "Dr. Elena Rodriguez", role: "Orthodontist", image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] pt-32 font-sans">
      {/* Oversized Typographic - Recipe 9 */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-32"
        >
          <h1 className="text-[15vw] font-black leading-[0.8] tracking-tighter uppercase mb-4">The Team</h1>
          <p className="text-xl text-[#1a1a1a]/60 max-w-xl italic font-serif">
            "A collective of specialists dedicated to the art and science of your smile."
          </p>
        </motion.div>

        <div className="space-y-48 pb-48">
          {team.map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="section grid lg:grid-cols-12 gap-12 items-center relative"
            >
              <div className="oversized-number text-[#1a1a1a]/5 pointer-events-none">
                {member.id}
              </div>
              
              <div className="lg:col-span-1 hidden lg:block">
                <div className="month-label">SPECIALIST</div>
              </div>

              <div className="lg:col-span-5 relative z-20">
                <h2 className="text-6xl font-black uppercase mb-4">{member.name}</h2>
                <p className="text-2xl font-serif italic text-[#1a1a1a]/60 mb-8">{member.role}</p>
                <p className="text-lg leading-relaxed mb-8">
                  With over 15 years of experience, {member.name.split(' ')[1]} has pioneered 
                  techniques in {member.role.toLowerCase()} that prioritize patient comfort 
                  and long-term aesthetic results.
                </p>
                <button className="border-b-2 border-black pb-2 font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">
                  View Full Bio
                </button>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/5] overflow-hidden rounded-3xl grayscale hover:grayscale-0 transition-all duration-700">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .oversized-number {
          font-family: var(--font-serif);
          font-weight: 900;
          font-size: 24vw;
          line-height: 0.8;
          position: absolute;
          top: -10vw;
          left: -2vw;
          z-index: 0;
        }
        .month-label {
          writing-mode: vertical-lr;
          text-orientation: mixed;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          font-weight: 800;
          font-size: 12px;
          padding: 12px 8px;
          background: #e5e5e5;
          color: #1a1a1a;
        }
        .section {
          border-bottom: 1px solid #e5e5e5;
          padding-bottom: 80px;
        }
      `}} />
    </div>
  );
}
