import { useState } from "react";
import { Calendar as CalendarIcon, Clock, ArrowRight, Users, Wrench, PhoneCall } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const types = [
  { key: "kickoff", icon: Users, title: "Kickoff Meeting", text: "Free consultation to understand your goals.", color: "from-orange-500 to-amber-500" },
  { key: "support", icon: Wrench, title: "Technical Support", text: "Troubleshoot an active issue with an engineer.", color: "from-cyan-500 to-sky-500" },
  { key: "consult", icon: PhoneCall, title: "Consultation Call", text: "30-minute call to plan your next project.", color: "from-emerald-500 to-teal-500" },
];

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

export default function Schedule() {
  const [type, setType] = useState("kickoff");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const confirm = (e) => {
    e.preventDefault();
    if (!date || !slot || !name || !email) {
      toast({ title: "Missing info", description: "Pick a date, time, and enter your details." });
      return;
    }
    toast({ title: "Meeting scheduled ✨", description: `${name}, you're booked for ${date} at ${slot}.` });
    setDate(""); setSlot(""); setName(""); setEmail("");
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950">
      <section className="relative py-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.12),transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs">SCHEDULE A MEETING</span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3">
            Let’s pick a <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">time</span> that works
          </h1>
          <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
            Choose a meeting type below. We'll confirm your slot instantly.
          </p>
        </div>
      </section>

      <section className="pb-8">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid md:grid-cols-3 gap-5">
          {types.map((t) => (
            <button key={t.key} onClick={() => setType(t.key)} className={`text-left rounded-2xl p-6 border transition-all ${
              type === t.key ? "border-orange-500/60 bg-gradient-to-b from-slate-900/90 to-slate-900/40" : "border-white/10 bg-white/[0.03] hover:border-white/20"
            }`}>
              <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center mb-4 shadow-lg`}>
                <t.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-white font-bold text-lg">{t.title}</div>
              <p className="text-slate-400 text-sm mt-2">{t.text}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <form onSubmit={confirm} className="rounded-3xl p-8 md:p-10 bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-white/10 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-slate-300 text-sm font-semibold flex items-center gap-2 mb-2"><CalendarIcon className="w-4 h-4" /> Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white outline-none [color-scheme:dark]" />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-semibold flex items-center gap-2 mb-2"><Clock className="w-4 h-4" /> Time</label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((t) => (
                    <button key={t} type="button" onClick={() => setSlot(t)} className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${
                      slot === t ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent" : "bg-white/5 text-slate-300 border-white/10 hover:border-white/20"
                    }`}>{t}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
            </div>

            <button className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all">
              Confirm Meeting <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
