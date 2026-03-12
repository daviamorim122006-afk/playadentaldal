import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: "Emily Thompson",
    role: "Patient for 5 years",
    content: "The best dental experience I've ever had. The staff is incredibly friendly, and Dr. Lumina is so gentle. My whole family comes here now!",
    rating: 5,
    image: "https://picsum.photos/seed/emily/100/100"
  },
  {
    name: "Michael Chen",
    role: "Cosmetic Patient",
    content: "I was always self-conscious about my smile until I visited Lumina Dental. The veneers they did are perfect and look so natural. Highly recommend!",
    rating: 5,
    image: "https://picsum.photos/seed/michael/100/100"
  },
  {
    name: "Sarah Johnson",
    role: "Mother of 3",
    content: "Finding a dentist that my kids actually enjoy visiting was a miracle. The pediatric care here is exceptional. They make it so fun for the little ones.",
    rating: 5,
    image: "https://picsum.photos/seed/sarah/100/100"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-brand-600 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 border-8 border-white rounded-full" />
        <div className="absolute bottom-20 right-20 w-64 h-64 border-8 border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-white/80 font-bold uppercase tracking-widest text-sm mb-4">Testimonials</p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
              What Our Patients <br /> Are Saying
            </h2>
            <div className="flex gap-4">
              <button 
                onClick={prev}
                className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-brand-600 transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={next}
                className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-brand-600 transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="relative h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="bg-white rounded-[3rem] p-12 shadow-2xl h-full flex flex-col justify-between">
                  <div>
                    <div className="flex text-amber-400 mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} size={20} fill="currentColor" />
                      ))}
                    </div>
                    <Quote className="text-brand-100 mb-4" size={48} />
                    <p className="text-xl text-slate-700 italic leading-relaxed">
                      "{testimonials[currentIndex].content}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-8">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name}
                      className="w-16 h-16 rounded-2xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xl font-serif font-bold text-slate-900">{testimonials[currentIndex].name}</h4>
                      <p className="text-sm font-medium text-slate-500">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
