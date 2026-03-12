import { motion } from 'motion/react';
import { Download, FileCheck, FileText, Send } from 'lucide-react';

export default function FormsPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] pt-32 font-sans">
      {/* Clean Utility - Recipe 8 */}
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <h1 className="text-6xl font-light tracking-tight mb-6">Patient Forms</h1>
          <p className="text-xl text-[#9e9e9e] max-w-2xl mx-auto">
            Save time during your visit by completing your paperwork in advance. 
            All forms are secure and HIPAA-compliant.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="card bg-white p-12 rounded-[32px] shadow-sm border border-black/5">
            <div className="w-16 h-16 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-8">
              <Send size={32} />
            </div>
            <h2 className="text-3xl font-medium mb-4">Digital Submission</h2>
            <p className="text-[#9e9e9e] mb-8 leading-relaxed">
              Complete your forms directly in your browser. No printing or scanning required. 
              The fastest way to get started.
            </p>
            <button className="w-full bg-[#1a1a1a] text-white py-4 rounded-full font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
              Start Online Forms
            </button>
          </div>

          <div className="card bg-white p-12 rounded-[32px] shadow-sm border border-black/5">
            <div className="w-16 h-16 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center mb-8">
              <Download size={32} />
            </div>
            <h2 className="text-3xl font-medium mb-4">Print & Bring</h2>
            <p className="text-[#9e9e9e] mb-8 leading-relaxed">
              Prefer the traditional way? Download our PDF forms, print them at home, 
              and bring them to your appointment.
            </p>
            <button className="w-full border-2 border-[#1a1a1a] text-[#1a1a1a] py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#1a1a1a] hover:text-white transition-all">
              Download PDF Bundle
            </button>
          </div>
        </div>

        <div className="space-y-4 mb-32">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#9e9e9e] mb-8">Available Documents</h3>
          {[
            { title: "New Patient Registration", size: "1.2 MB", type: "Required" },
            { title: "Medical History Questionnaire", size: "850 KB", type: "Required" },
            { title: "HIPAA Privacy Policy", size: "420 KB", type: "Notice" },
            { title: "Financial Agreement", size: "560 KB", type: "Required" },
            { title: "Records Release Form", size: "310 KB", type: "Optional" }
          ].map((form, i) => (
            <div key={i} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-black/5 hover:border-brand-600/30 transition-colors group">
              <div className="flex items-center gap-6">
                <div className="text-slate-400 group-hover:text-brand-600 transition-colors">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="font-medium">{form.title}</h4>
                  <p className="text-xs text-[#9e9e9e] uppercase tracking-widest mt-1">{form.size} • {form.type}</p>
                </div>
              </div>
              <button className="p-3 rounded-full hover:bg-slate-50 transition-colors">
                <Download size={20} className="text-slate-400" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-[#1a1a1a] text-white p-16 rounded-[48px] flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h2 className="text-4xl font-light mb-4">Need help?</h2>
            <p className="text-white/60">
              If you're unsure which forms you need to complete, our patient coordinator 
              is available to assist you.
            </p>
          </div>
          <button className="bg-white text-[#1a1a1a] px-12 py-6 rounded-full text-xl font-bold hover:scale-105 transition-transform">
            Call (555) 123-4567
          </button>
        </div>
      </div>
    </div>
  );
}
