import { useState } from "react";
import { Monitor, Lock, Download, KeyRound } from "lucide-react";
import { useToast } from "../hooks/use-toast";

export default function RemoteAccess() {
  const [code, setCode] = useState("");
  const { toast } = useToast();

  const connect = () => {
    if (!code || code.length < 4) {
      toast({ title: "Enter the code", description: "The code is provided by your technician." });
      return;
    }
    toast({ title: "Connecting...", description: "Hand this screen to your technician." });
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950">
      <section className="relative py-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.15),transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs">REMOTE ACCESS</span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3">
            Connect with a <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">technician</span>
          </h1>
          <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
            Download our remote support client or enter the connection code your technician provided.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl p-8 bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-white/10">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-500 flex items-center justify-center mb-5 shadow-lg shadow-cyan-500/30">
              <Download className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-white font-bold text-xl">Download Support Client</h3>
            <p className="text-slate-400 text-sm mt-2">A lightweight, one-time client for fast remote help.</p>
            <div className="mt-5 space-y-2">
              {["Windows", "macOS", "Linux"].map((os) => (
                <button key={os} onClick={() => toast({ title: `${os} download starting`, description: "Thanks! Your technician will connect shortly." })} className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/40 text-white text-sm font-semibold transition-colors">
                  <span className="flex items-center gap-2"><Monitor className="w-4 h-4 text-orange-400" /> {os} Client</span>
                  <Download className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl p-8 bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-white/10">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-5 shadow-lg shadow-orange-500/30">
              <KeyRound className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-white font-bold text-xl">Enter Connection Code</h3>
            <p className="text-slate-400 text-sm mt-2">Your technician will give you a code. Type it below.</p>
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="XXXX-XXXX" className="w-full mt-5 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white text-center tracking-widest font-mono outline-none" />
            <button onClick={connect} className="w-full mt-4 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all">Connect Now</button>
            <div className="flex items-center gap-2 mt-5 text-slate-500 text-xs">
              <Lock className="w-3.5 h-3.5" /> All sessions are encrypted end-to-end.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
