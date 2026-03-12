import { motion } from 'motion/react';
import { Activity, Clock, Users, Zap } from 'lucide-react';

export default function RealTimePage() {
  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] pt-32 font-mono">
      {/* Technical Dashboard - Recipe 1 */}
      <div className="max-w-7xl mx-auto px-6">
        <header className="flex justify-between items-center border-b border-[#141414] pb-8 mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter uppercase">Live Status</h1>
            <p className="text-xs opacity-50 italic font-serif">System: Playa_Dental_v2.4 // Status: Operational</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-[#141414] text-[#E4E3E0] px-4 py-2 rounded-sm">
              <div className="w-2 h-2 bg-[#00FF00] rounded-full animate-pulse" />
              <span className="text-xs font-bold">LIVE FEED</span>
            </div>
          </div>
        </header>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Current Wait", value: "12 MIN", icon: Clock },
            { label: "Active Rooms", value: "08 / 10", icon: Activity },
            { label: "Patients Today", value: "42", icon: Users },
            { label: "System Load", value: "14%", icon: Zap }
          ].map((stat, i) => (
            <div key={i} className="border border-[#141414] p-6 hover:bg-[#141414] hover:text-[#E4E3E0] transition-all cursor-crosshair">
              <div className="flex justify-between items-start mb-4">
                <stat.icon size={16} />
                <span className="text-[10px] opacity-50">0{i+1}</span>
              </div>
              <p className="text-[10px] uppercase mb-1">{stat.label}</p>
              <p className="text-3xl font-bold tracking-tighter">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="border border-[#141414] overflow-hidden">
          <div className="grid grid-cols-4 p-4 border-b border-[#141414] bg-[#141414]/5 text-[10px] font-bold uppercase tracking-widest italic font-serif">
            <div>Patient ID</div>
            <div>Status</div>
            <div>Room</div>
            <div>Time Remaining</div>
          </div>
          {[
            { id: "PX-902", status: "IN PROGRESS", room: "04", time: "14:20" },
            { id: "PX-841", status: "PREPPING", room: "02", time: "05:10" },
            { id: "PX-773", status: "WAITING", room: "--", time: "12:00" },
            { id: "PX-612", status: "COMPLETED", room: "01", time: "00:00" },
            { id: "PX-550", status: "IN PROGRESS", room: "06", time: "22:45" }
          ].map((row, i) => (
            <div key={i} className="data-row grid grid-cols-4 p-4 border-b border-[#141414] last:border-b-0 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors group">
              <div className="data-value">{row.id}</div>
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${row.status === 'WAITING' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                <span className="text-[10px]">{row.status}</span>
              </div>
              <div className="data-value">{row.room}</div>
              <div className="data-value">{row.time}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 border border-[#141414] bg-[#141414] text-[#E4E3E0]">
          <h3 className="text-xl font-bold mb-4 italic font-serif">Real-time Diagnostics</h3>
          <div className="grid grid-cols-10 gap-1">
            {[...Array(100)].map((_, i) => (
              <div 
                key={i} 
                className={`h-2 rounded-full ${Math.random() > 0.8 ? 'bg-red-500' : 'bg-[#00FF00] opacity-30'}`} 
              />
            ))}
          </div>
          <p className="text-[10px] mt-4 opacity-50 tracking-widest uppercase">Scanning all systems for optimal performance...</p>
        </div>
      </div>
    </div>
  );
}
