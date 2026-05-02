import { Link } from "react-router-dom";
import { Gamepad2, Monitor, Wifi, Headphones, Cpu, ArrowRight } from "lucide-react";
import { images } from "../mock";

export default function Gaming() {
  const services = [
    { icon: Monitor, title: "Gaming PC Builds", text: "Custom rigs tuned for your favorite games and budget." },
    { icon: Wifi, title: "Low-Latency Networks", text: "Wired-backbone and QoS tuning for serious online play." },
    { icon: Cpu, title: "Console Setup", text: "Xbox, PlayStation, Switch — hardwired and dialed in." },
    { icon: Headphones, title: "Streaming Studios", text: "Cameras, capture cards, mics, lighting. Go live pro." },
  ];
  return (
    <div className="pt-28 pb-20 bg-slate-950">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${images.cyberLaptop})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.2),transparent_55%)]" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs flex items-center gap-2 justify-center">
            <Gamepad2 className="w-4 h-4" /> GAMING DIVISION
          </span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3">
            Build, play, and <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-orange-400 bg-clip-text text-transparent">stream</span> with zero lag
          </h1>
          <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
            From custom-built gaming rigs to low-latency home networks, Akhona Services helps gamers get the performance they deserve.
          </p>
          <div className="flex items-center justify-center gap-3 mt-8">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all">
              Book a Build <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <div key={i} className="rounded-2xl p-6 bg-gradient-to-b from-slate-900/80 to-slate-900/20 border border-white/10 hover:border-purple-500/40 transition-all">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30">
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white font-bold text-lg">{s.title}</h3>
              <p className="text-slate-400 text-sm mt-2">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
