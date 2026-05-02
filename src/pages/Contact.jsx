import { useState } from "react";
import { Phone, Mail, Clock, MapPin, Send, MessageSquare } from "lucide-react";
import { contactInfo } from "../mock";
import { useToast } from "../hooks/use-toast";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const { toast } = useToast();

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast({ title: "Missing info", description: "Please fill your name and email." });
      return;
    }
    toast({ title: "Message sent ✨", description: "Typically responds in under 5 minutes!" });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950">
      <section className="relative py-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.15),transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs">CONTACT US</span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3">
            Contact <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Akhona Services</span>
          </h1>
          <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
            Help is one click or call away. Typically responds in under 5 minutes.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-8">
          {/* Info */}
          <div className="space-y-4">
            {contactInfo.map((c, i) => (
              <a
                key={i}
                href={c.href || "#"}
                onClick={(e) => !c.href && e.preventDefault()}
                className="group flex items-start gap-4 rounded-2xl p-5 bg-gradient-to-b from-slate-900/70 to-slate-900/20 border border-white/10 hover:border-orange-500/40 transition-colors"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <c.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs font-semibold tracking-widest">{c.label.toUpperCase()}</div>
                  <div className="text-white font-bold text-lg mt-0.5 group-hover:text-orange-400 transition-colors">{c.value}</div>
                </div>
              </a>
            ))}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-orange-500/10 to-amber-500/5 border border-orange-500/20">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-orange-400" />
                <div>
                  <div className="text-white font-bold">Live chat available</div>
                  <div className="text-slate-400 text-sm">Use the chat widget at the bottom left to reach an agent.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="rounded-3xl p-8 bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-white/10">
            <h2 className="text-white font-black text-2xl">Send us a message</h2>
            <p className="text-slate-400 text-sm mt-1">We’ll get back to you fast.</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name*" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email*" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone*" className="sm:col-span-2 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows="5" placeholder="Message" className="sm:col-span-2 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
            </div>
            <button className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
