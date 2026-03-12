import { motion } from 'motion/react';
import { Users, Zap, Clock, TrendingUp } from 'lucide-react';

const stats = [
  { label: "Customers", value: "15,000+", icon: Users },
  { label: "Interactions", value: "8000+", icon: Zap },
  { label: "Hour Save", value: "30000+", icon: Clock },
  { label: "Total engagement", value: "99.5%", icon: TrendingUp },
];

export default function Footer() {
  return (
    <footer className="bg-brand-500 text-white pt-32 pb-16 overflow-hidden relative">
      {/* Decorative Wavy Line */}
      <div className="absolute top-0 left-0 w-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="w-full">
          <path fill="#ffffff" d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-24">
          <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-8">
            leading companies chose omoway to manage their recruitment process
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-4"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent">
                <stat.icon size={20} />
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-serif font-bold mb-1">{stat.value}</p>
                <p className="text-xs font-bold text-brand-200 uppercase tracking-widest">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-brand-200 text-xs font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-brand-900 font-serif text-lg font-bold">
              P
            </div>
            <span>Playa Dental © 2026</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
