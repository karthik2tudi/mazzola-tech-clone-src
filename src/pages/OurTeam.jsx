import { Users, Award, HeartHandshake } from "lucide-react";
import { team, images } from "../mock";

export default function OurTeam() {
  return (
    <div className="pt-28 pb-20 bg-slate-950">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${images.teamWorking})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 to-slate-950" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs">MEET THE TEAM</span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3">
            The experts behind <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Akhona Services</span>
          </h1>
          <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
            A multi-engineer team dedicated to making technology simple, reliable and effective for your business.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid md:grid-cols-3 gap-5">
          {[
            { icon: Users, title: "Multi-engineer team", text: "Depth across every IT domain — from networking to AI." },
            { icon: Award, title: "Certified professionals", text: "CCNP, CISSP, AWS, Azure — real credentials, real results." },
            { icon: HeartHandshake, title: "Client-first approach", text: "We treat your systems as if they were our own." },
          ].map((f, i) => (
            <div key={i} className="rounded-2xl p-6 bg-white/[0.03] border border-white/10">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white font-bold text-lg">{f.title}</h3>
              <p className="text-slate-400 text-sm mt-2">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((m, i) => (
              <div key={i} className="group relative rounded-2xl p-6 bg-gradient-to-b from-slate-900/80 to-slate-900/20 border border-white/10 hover:border-orange-500/40 transition-all hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500 blur-lg opacity-40 group-hover:opacity-70 transition-opacity" />
                    <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-xl">
                      {m.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">{m.name}</div>
                    <div className="text-orange-400 text-sm font-semibold">{m.role}</div>
                  </div>
                </div>
                <p className="text-slate-400 text-sm mt-4 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
