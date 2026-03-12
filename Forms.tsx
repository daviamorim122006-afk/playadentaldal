import { motion } from 'motion/react';
import { FileText, Download, ExternalLink } from 'lucide-react';

const forms = [
  {
    title: "New Patient Registration",
    description: "Complete your basic information before your first visit.",
    type: "Online Form",
    icon: FileText
  },
  {
    title: "Medical History",
    description: "Provide details about your health history and medications.",
    type: "Download PDF",
    icon: Download
  },
  {
    title: "Privacy Policy (HIPAA)",
    description: "Review our commitment to protecting your personal data.",
    type: "View Online",
    icon: ExternalLink
  },
  {
    title: "Dental Insurance Info",
    description: "Submit your insurance details for faster processing.",
    type: "Online Form",
    icon: FileText
  }
];

export default function Forms() {
  return (
    <section id="forms" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-4"
          >
            Patient Forms
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6"
          >
            Save Time at Your Appointment
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            Download or fill out our patient forms online to expedite your check-in process.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {forms.map((form, index) => (
            <motion.div
              key={form.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-[3rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all flex items-center gap-8"
            >
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-brand-600 shadow-sm group-hover:scale-110 transition-transform shrink-0">
                <form.icon size={32} />
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-serif font-bold text-slate-800">{form.title}</h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-brand-100 text-brand-700 px-2 py-1 rounded-md">{form.type}</span>
                </div>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{form.description}</p>
                <button className="text-brand-600 font-bold text-sm flex items-center gap-2 group/btn">
                  Access Form
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-10 rounded-[3rem] bg-brand-600 text-white text-center shadow-2xl shadow-brand-600/20"
        >
          <h3 className="text-2xl font-serif font-bold mb-4">Need help with your forms?</h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">If you have any questions about which forms you need to complete, please don't hesitate to contact our friendly office staff.</p>
          <button className="bg-white text-brand-600 px-10 py-4 rounded-full font-bold hover:bg-slate-50 transition-all shadow-lg">
            Call Our Office
          </button>
        </motion.div>
      </div>
    </section>
  );
}
