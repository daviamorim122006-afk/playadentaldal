import { motion } from 'motion/react';
import { Clock, ShieldCheck, Users, Award } from 'lucide-react';

const features = [
  {
    title: "Modern Technology",
    description: "We use the latest dental tech for precise diagnosis and painless treatments.",
    icon: Award,
    color: "bg-blue-500"
  },
  {
    title: "Experienced Team",
    description: "Our board-certified specialists have decades of combined experience.",
    icon: Users,
    color: "bg-emerald-500"
  },
  {
    title: "Patient Comfort",
    description: "Enjoy a spa-like environment with amenities designed for your relaxation.",
    icon: ShieldCheck,
    color: "bg-purple-500"
  },
  {
    title: "Flexible Scheduling",
    description: "Early morning and evening appointments to fit your busy lifestyle.",
    icon: Clock,
    color: "bg-amber-500"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8 leading-tight">
              Excellence in Every <br /> Detail of Your Care
            </h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              We understand that visiting the dentist can be stressful for some. 
              That's why we've built our practice around the principles of 
              transparency, comfort, and clinical excellence.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  <div className={`w-12 h-12 ${feature.color} text-white rounded-xl flex items-center justify-center shadow-lg shadow-current/20`}>
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-slate-800">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000" 
                alt="Dental Room" 
                className="w-full h-80 object-cover rounded-[3rem]"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1460676746856-e6561b293c22?auto=format&fit=crop&q=80&w=1000" 
                alt="Dental Tools" 
                className="w-full h-64 object-cover rounded-[3rem]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4 pt-12">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000" 
                alt="Patient Care" 
                className="w-full h-64 object-cover rounded-[3rem]"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000" 
                alt="Smiling Patient" 
                className="w-full h-80 object-cover rounded-[3rem]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-8 rounded-3xl shadow-2xl text-center min-w-[200px]">
              <p className="text-4xl font-serif font-bold text-brand-600 mb-1">99%</p>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Patient <br /> Satisfaction</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
