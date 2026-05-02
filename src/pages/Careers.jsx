import { useState } from "react";
import { Briefcase, MapPin, Clock, ArrowRight, Sparkles } from "lucide-react";
import { useToast } from "../hooks/use-toast";

export default function Careers() {
  const jobs = [
    { title: "Senior Network Engineer", type: "Full-time", location: "Cleveland, OH", desc: "Design and support enterprise networks for our commercial clients." },
    { title: "Field IT Technician", type: "Full-time", location: "Tri-County Area", desc: "On-site support for residential and small business clients." },
    { title: "Cybersecurity Analyst", type: "Full-time", location: "Remote / Hybrid", desc: "Monitor, detect, and respond to security incidents across client environments." },
    { title: "AI Automation Engineer", type: "Full-time", location: "Remote", desc: "Build LLM-powered internal tools and client automations." },
    { title: "Cable / Low-Voltage Installer", type: "Full-time", location: "Ohio", desc: "Structured cabling, cameras, and low-voltage for commercial builds." },
    { title: "Helpdesk Specialist", type: "Full-time", location: "Cleveland, OH", desc: "Tier-1/2 support. First line of contact for all client tickets." },
  ];

  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", role: "", message: "" });

  const apply = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast({ title: "Missing info", description: "Please fill your name and email." });
      return;
    }
    toast({ title: "Application received 🎉", description: `Thanks ${form.name}! We'll be in touch.` });
    setForm({ name: "", email: "", role: "", message: "" });
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950">
      <section className="relative py-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.15),transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" /> WE’RE HIRING
          </span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3">
            Build your <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">career</span> with us
          </h1>
          <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
            Join a multi-engineer team solving real problems for real clients. No cookie-cutter work — just growth, autonomy, and a great crew.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((j, i) => (
            <div key={i} className="group rounded-2xl p-5 bg-gradient-to-b from-slate-900/80 to-slate-900/20 border border-white/10 hover:border-orange-500/40 transition-all hover:-translate-y-1">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white font-bold text-lg">{j.title}</h3>
              <p className="text-slate-400 text-sm mt-1.5">{j.desc}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {j.type}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {j.location}</span>
              </div>
              <button
                onClick={() => { setForm({ ...form, role: j.title }); window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }); }}
                className="inline-flex items-center gap-1 mt-4 text-orange-400 text-sm font-semibold hover:gap-2 transition-all"
              >
                Apply now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <div className="rounded-3xl p-8 md:p-10 bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-white/10">
            <h2 className="text-white font-black text-3xl">Submit your application</h2>
            <p className="text-slate-400 mt-2">Tell us about yourself. We read every message.</p>
            <form onSubmit={apply} className="grid sm:grid-cols-2 gap-4 mt-6">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="Role you're applying for" className="sm:col-span-2 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows="4" placeholder="Tell us about yourself" className="sm:col-span-2 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <button className="sm:col-span-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all">Submit Application</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
