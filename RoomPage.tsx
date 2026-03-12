import { motion } from 'motion/react';

export default function RoomPage() {
  return (
    <div className="min-h-screen bg-[#0a0502] text-white relative overflow-hidden pt-32">
      {/* Atmospheric Background - Recipe 7 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-[#3a1510] rounded-full blur-[120px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-[#ff4e00] rounded-full blur-[100px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-7xl md:text-9xl font-serif font-light tracking-tighter mb-8">The Room</h1>
          <p className="text-xl text-white/60 font-serif italic max-w-2xl mx-auto leading-relaxed">
            "A sanctuary designed for serenity. Every detail, from the lighting to the acoustics, 
            is crafted to transport you to a state of complete relaxation."
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="player-chrome p-12 aspect-square flex flex-col justify-center"
            style={{ 
              background: 'rgba(255, 80, 20, 0.05)', 
              backdropFilter: 'blur(30px)',
              borderRadius: '4rem',
              border: '1px solid rgba(255, 200, 150, 0.1)'
            }}
          >
            <h2 className="text-4xl font-serif mb-6 text-white/90">Sensory Design</h2>
            <div className="lyric-viewport h-64 overflow-hidden relative">
              <div className="lyric-content space-y-4">
                <p className="active text-white">Ambient soundscapes to mask clinical noise.</p>
                <p>Adjustable lighting to match your circadian rhythm.</p>
                <p>Ergonomic seating that feels like weightlessness.</p>
                <p>Aromatherapy tailored to your preference.</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000" 
              alt="Treatment Room" 
              className="w-full h-[500px] object-cover rounded-[4rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
