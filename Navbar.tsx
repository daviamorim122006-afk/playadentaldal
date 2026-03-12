import { motion } from 'motion/react';
import { Menu, Phone, X, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-brand-600 text-white py-2 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><MapPin size={12} className="text-accent" /> 123 Dental Plaza, Beverly Hills</span>
            <span className="flex items-center gap-2"><Phone size={12} className="text-accent" /> (555) 123-4567</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={12} className="text-accent" />
            <span>Mon-Thu: 8AM-6PM • Fri: 8AM-5PM • Sat: 9AM-2PM • Sun: Closed</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-4">
        <motion.div 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="max-w-7xl mx-auto glass rounded-full px-8 py-4 flex items-center justify-between shadow-lg shadow-brand-500/5"
        >
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-accent font-serif text-xl font-bold">
            P
          </div>
          <span className="text-xl font-serif font-bold tracking-tight text-brand-500">Playa Dental</span>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
            { name: 'Our Team', href: '/team' },
            { name: 'New Patients', href: '/new-patient' },
            { name: 'Forms', href: '/forms' },
            { name: 'Dental Services', href: '/services' },
            { name: 'Contact', href: '/contact' }
          ].map((item) => (
            <Link 
              key={item.name} 
              to={item.href}
              className="text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-brand-500 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="tel:+1234567890" 
            className="hidden sm:flex items-center gap-2 text-slate-500 font-bold"
          >
            <Phone size={16} />
            <span className="text-xs tracking-widest uppercase">(555) 123-4567</span>
          </a>
          <button className="btn-primary !py-2.5 !px-6 !text-xs !uppercase !tracking-widest">
            Book Now
          </button>
          <button 
            className="md:hidden text-slate-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-24 left-6 right-6 glass rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex flex-col gap-6 text-center">
            {[
              { name: 'Home', href: '/' },
              { name: 'About', href: '/about' },
              { name: 'Our Team', href: '/team' },
              { name: 'New Patients', href: '/new-patient' },
              { name: 'Forms', href: '/forms' },
              { name: 'Dental Services', href: '/services' },
              { name: 'Contact', href: '/contact' }
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.href}
                className="text-lg font-medium text-slate-800"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
      </div>
    </nav>
  );
}
