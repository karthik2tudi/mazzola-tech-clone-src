import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { services, processSteps, images } from "../mock";
import RevealCard from "../components/ui/reveal-card";

export default function Services() {
  const [active, setActive] = useState(null);

  return (
    <div className="pt-28 pb-20 bg-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${images.dataCenter})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.15),transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs">OUR SERVICES</span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3 leading-tight">
            IT Solutions, Support, and <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Consulting Services</span>
          </h1>
          <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
            Every business has unique needs and challenges. We take a personalized approach to every project we work on.
          </p>
        </div>
      </section>

      {/* Process */}
      <section>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
          <div className="text-center mb-12">
            <h2 className="text-white font-black text-3xl md:text-4xl">Here’s how our process works</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((p, i) => (
              <RevealCard key={i} delay={i * 120} from="right" className="relative rounded-2xl p-6 bg-white/[0.03] border border-white/10">
                <div className="absolute -top-3 left-6 text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white">STEP {i + 1}</div>
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center mt-2 mb-4">
                  <p.icon className="w-5 h-5 text-orange-400" />
                </div>
                <div className="text-white font-bold">{p.title}</div>
                <p className="text-slate-400 text-sm mt-1.5">{p.text}</p>
              </RevealCard>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all">
              Schedule a free kickoff meeting <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Service Menu */}
      <section>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
          <div className="text-center mb-12">
            <span className="text-orange-400 font-bold tracking-widest text-xs">SERVICES MENU</span>
            <h2 className="text-white font-black text-3xl md:text-4xl mt-3">Our services menu</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => {
              const isOpen = active === s.id;
              return (
                <div key={s.id} className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-white/10 hover:border-orange-500/40 transition-all">
                  <div className={`h-1.5 bg-gradient-to-r ${s.accent}`} />
                  <div className="p-6">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${s.accent} flex items-center justify-center shadow-lg mb-4`}>
                      <s.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-xl">{s.title}</h3>
                    <p className="text-slate-400 text-sm mt-2">{isOpen ? s.description : s.short}</p>
                    <button
                      onClick={() => setActive(isOpen ? null : s.id)}
                      className="inline-flex items-center gap-1 mt-4 text-orange-400 text-sm font-semibold hover:gap-2 transition-all"
                    >
                      {isOpen ? "Show less" : "Learn More"} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-orange-400 font-bold tracking-widest text-xs">WHY AKHONA SERVICES</span>
            <h2 className="text-white font-black text-4xl md:text-5xl tracking-tight mt-3">
              A step above <span className="text-orange-400">the rest</span>
            </h2>
            <p className="text-slate-300 mt-5">
              We are against the cookie-cutter approach, which is why we listen to all your concerns attentively to provide individualized solutions. Our team wants to change the IT industry and give clients exactly what they need, when they need it.
            </p>
            <ul className="mt-6 space-y-3">
              {["Multi-engineer team with 25+ years combined experience", "Transparent pricing and clear proposals", "24/7/365 live support", "Residential and commercial expertise"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-slate-200">
                  <span className="mt-0.5 h-5 w-5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-cyan-500/20 to-orange-500/20 blur-3xl rounded-3xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <img src={images.serverRack} alt="" className="rounded-2xl h-52 w-full object-cover border border-white/10" />
              <img src={images.cyberTeal} alt="" className="rounded-2xl h-52 w-full object-cover border border-white/10 mt-8" />
              <img src={images.blueCables} alt="" className="rounded-2xl h-52 w-full object-cover border border-white/10" />
              <img src={images.cloud} alt="" className="rounded-2xl h-52 w-full object-cover border border-white/10 mt-8" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
