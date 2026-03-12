import { motion } from 'motion/react';
import { Check, FileText, Shield, UserPlus } from 'lucide-react';

export default function NewPatientPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] pt-32 font-sans">
      {/* Clean Utility - Recipe 8 */}
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-light tracking-tight mb-4">Welcome to Playa</h1>
          <p className="text-lg text-[#9e9e9e] max-w-xl">
            We've simplified the onboarding process so you can focus on your health. 
            Everything you need is right here.
          </p>
        </motion.div>

        <div className="grid gap-6 mb-12">
          {[
            { title: "Digital Registration", desc: "Complete your forms online in under 5 minutes.", icon: FileText, status: "Ready" },
            { title: "Insurance Verification", desc: "We handle the paperwork with your provider.", icon: Shield, status: "Instant" },
            { title: "First Visit Guide", desc: "What to expect during your initial consultation.", icon: UserPlus, status: "View" }
          ].map((item, i) => (
            <div key={i} className="card bg-white p-8 rounded-[24px] shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-[#f5f5f5] rounded-full flex items-center justify-center text-[#4a4a4a]">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-1">{item.title}</h3>
                  <p className="text-sm text-[#9e9e9e]">{item.desc}</p>
                </div>
              </div>
              <button className="bg-[#1a1a1a] text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-80 transition-opacity">
                {item.status}
              </button>
            </div>
          ))}
        </div>

        <div className="card bg-white p-12 rounded-[32px] shadow-sm mb-12">
          <h2 className="text-2xl font-medium mb-8">Onboarding Progress</h2>
          <div className="dot-chart mb-8">
            {[...Array(30)].map((_, i) => (
              <div key={i} className={`dot ${i < 18 ? 'active' : ''}`} />
            ))}
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm text-[#9e9e9e]">60% of new patients complete forms before arrival.</p>
            <div className="big-stat text-[#1a1a1a]">60%</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#9e9e9e]">Checklist</h4>
            {[
              "Valid Photo Identification",
              "Insurance Card (Digital or Physical)",
              "List of Current Medications",
              "Previous Dental Records"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                  <Check size={12} />
                </div>
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="bg-[#1a1a1a] text-white p-8 rounded-[24px] flex flex-col justify-between">
            <p className="text-lg font-light leading-relaxed">
              "The most seamless medical onboarding I've ever experienced. 
              Everything was ready before I even sat down."
            </p>
            <p className="text-sm text-white/50 mt-4">— James Wilson, Patient</p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .dot-chart {
          display: grid;
          grid-template-columns: repeat(30, 1fr);
          gap: 4px;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #e0e0e0;
        }
        .dot.active {
          background-color: #1a1a1a;
        }
      `}} />
    </div>
  );
}
