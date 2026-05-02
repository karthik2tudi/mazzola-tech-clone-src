import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";
import { stats, services, processSteps, images } from "../mock";
import RevealCard from "../components/ui/reveal-card";

const countDuration = 2000;

function useCountUp(target, active, duration = countDuration) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return undefined;
    }

    let frameId;
    const startedAt = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [active, duration, target]);

  return value;
}

function useInViewOnce() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) {
      return undefined;
    }

    const node = ref.current;

    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isVisible]);

  return [ref, isVisible];
}

const AnimatedStatValue = ({ value, active }) => {
  const slashParts = value.split("/");

  if (slashParts.length > 1 && slashParts.every((part) => Number.isFinite(Number(part)))) {
    return slashParts.map((part) => Number(part)).map((part, index, parts) => (
      <span key={`${part}-${index}`}>
        <CountedNumber target={part} active={active} />
        {index < parts.length - 1 ? "/" : ""}
      </span>
    ));
  }

  const match = value.match(/^([^\d]*)(\d+)(.*)$/);

  if (!match) {
    return value;
  }

  const [, prefix, target, suffix] = match;

  return (
    <>
      {prefix}
      <CountedNumber target={Number(target)} active={active} />
      {suffix}
    </>
  );
};

const CountedNumber = ({ target, active }) => {
  const value = useCountUp(target, active);

  return value;
};

const Hero = () => (
  <section className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24">
    {/* Background */}
    <div className="absolute inset-0 bg-slate-950" />
    <div
      className="absolute inset-0 bg-cover bg-center opacity-40"
      style={{ backgroundImage: `url(${images.heroNetwork})` }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/70 to-slate-950" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,rgba(249,115,22,0.18),transparent_55%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(14,165,233,0.15),transparent_55%)]" />

    <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur mb-6">
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-slate-200 text-xs font-semibold tracking-wide">TRUSTED BY 150+ BUSINESSES ACROSS THE USA</span>
        </div>

        <h1 className="text-white font-black tracking-tight text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
          IT Solutions and <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
            Consulting Services
          </span>
          <br className="hidden md:block" />
          <span className="text-slate-200"> in Tri-County Area</span>
        </h1>

        <p className="text-slate-300 text-lg md:text-xl mt-7 max-w-2xl mx-auto leading-relaxed">
          From phone problems to Wi-Fi issues, count on our team of professionals at Akhona Services to help you — with the speed, clarity, and care you deserve.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all"
          >
            Get Started Today
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold backdrop-blur transition-all"
          >
            Learn More About Our Services
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 mt-10 text-slate-300 text-sm">
          {["24/7/365 Live Support", "<5 Min Response", "99% Success Rate"].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* glow ribbon */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-gradient-to-t from-orange-500/10 to-transparent blur-3xl" />
  </section>
);

const Stats = () => {
  const [statsRef, statsVisible] = useInViewOnce();

  return (
    <section ref={statsRef} className="relative -mt-12 z-10 w-full">
      <div className="w-full">
        <div className="relative overflow-hidden border-y border-white/10 bg-slate-950/90 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl md:p-5">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/18 via-slate-900/70 to-cyan-500/14" />
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-28 right-4 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-3 text-center sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((s, i) => (
              <div key={i} className="group rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-5 shadow-inner shadow-white/5 transition-colors hover:border-orange-400/40 hover:bg-white/[0.07]">
                <div className="text-2xl md:text-3xl lg:text-[2rem] font-black bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent group-hover:from-orange-300 group-hover:to-orange-500 transition-all whitespace-nowrap tabular-nums">
                  <AnimatedStatValue value={s.value} active={statsVisible} />
                </div>
                <div className="text-slate-300/85 text-xs md:text-sm mt-2 font-medium leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
  </section>
  );
};

const Mission = () => (
  <section className="relative py-16">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 to-cyan-500/20 blur-2xl rounded-3xl" />
        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40">
          <img src={images.teamWorking} alt="Team" className="w-full h-[420px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-white font-bold">Fast Response</div>
              <div className="text-slate-300 text-sm">Under 5 minutes, every time.</div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <span className="text-orange-400 font-bold tracking-widest text-xs">OUR MISSION</span>
        <h2 className="text-white font-black text-4xl md:text-5xl tracking-tight mt-3 leading-tight">
          A Reputable IT Consulting Company <span className="text-orange-400">You Can Rely On</span>
        </h2>
        <p className="text-slate-300 text-lg mt-5 leading-relaxed">
          Our purpose and goal are to take the complexity and hassle out of technology. For every company we work with, our team strives to make a positive impact on their IT department while maximizing efficiency.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mt-8">
          {[
            { icon: ShieldCheck, title: "No Cookie-Cutter", text: "We listen, then tailor the plan to your goals." },
            { icon: Zap, title: "Lightning Fast", text: "Average response under 5 minutes." },
          ].map((f, i) => (
            <div key={i} className="rounded-2xl p-5 bg-white/5 border border-white/10 hover:border-orange-500/40 transition-colors">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center mb-3">
                <f.icon className="w-5 h-5 text-orange-400" />
              </div>
              <div className="text-white font-bold">{f.title}</div>
              <p className="text-slate-400 text-sm mt-1">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ServicesGrid = () => (
  <section className="relative pt-0 pb-16 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.08),transparent_60%)]" />
    <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <span className="text-orange-400 font-bold tracking-widest text-xs">WHAT WE OFFER</span>
        <h2 className="text-white font-black text-4xl md:text-5xl tracking-tight mt-3">
          Solutions for every <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">IT challenge</span>
        </h2>
        <p className="text-slate-300 mt-5 text-lg">
          Whether you are a homeowner or a business owner, we are confident that our team can help improve your IT systems and computers.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s) => (
          <div key={s.id} className="group" style={{ perspective: 1000, minHeight: "320px" }}>
            <div style={{ transformStyle: "preserve-3d" }} className="relative h-full w-full rounded-2xl border border-white/10 shadow-lg transition-all duration-700 group-hover:[transform:rotateY(180deg)]">
              <div className={`absolute inset-0 rounded-2xl p-6 bg-gradient-to-b from-slate-900/60 to-slate-900/20 ${s.accent} border border-white/10 shadow-inner [backface-visibility:hidden]`}>
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${s.accent} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                  <div className={`relative h-12 w-12 rounded-xl bg-gradient-to-br ${s.accent} flex items-center justify-center shadow-lg mb-5`}>
                    <s.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-xl">{s.title}</h3>
                  <p className="text-slate-300 text-sm mt-2 leading-relaxed">{s.short}</p>
                  <div className="mt-5 text-orange-400 text-sm font-semibold">Learn more</div>
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl p-6 bg-slate-950 border border-white/10 shadow-inner [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <div className="relative h-full w-full flex flex-col justify-between">
                  <div>
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${s.accent} flex items-center justify-center shadow-lg mb-5`}>
                      <s.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-xl">{s.title}</h3>
                    <p className="text-slate-300 text-sm mt-4 leading-relaxed">{s.description}</p>
                  </div>
                  <div className="mt-6 text-sm text-slate-400">Click or tap to explore all services.</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Process = () => (
  <section className="relative pt-0 pb-16">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-orange-400 font-bold tracking-widest text-xs">OUR PROCESS</span>
        <h2 className="text-white font-black text-4xl md:text-5xl tracking-tight mt-3">
          Turn IT chaos into <span className="text-orange-400">confidence</span>
        </h2>
        <p className="text-slate-300 mt-5 text-lg">A personalized approach to every project. Here is how we work.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
        {processSteps.map((p, i) => (
          <RevealCard key={i} delay={i * 120} from="right" className="relative group rounded-2xl p-6 bg-white/[0.03] border border-white/10 hover:border-orange-500/40 transition-all">
            <div className="absolute -top-3 left-6 text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white">
              STEP {i + 1}
            </div>
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center mt-2 mb-4 group-hover:border-orange-500/40 transition-colors">
              <p.icon className="w-5 h-5 text-orange-400" />
            </div>
            <div className="text-white font-bold">{p.title}</div>
            <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">{p.text}</p>
          </RevealCard>
        ))}
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="relative">
    <div className="max-w-6xl mx-auto px-5 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl p-10 md:p-14 border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.25),transparent_50%)]" />
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-white font-black text-3xl md:text-4xl tracking-tight">Take the first step toward your technology goals.</h3>
            <p className="text-white/90 mt-3 text-lg">Free kickoff meeting. No cookie-cutter solutions. Just a plan that fits.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-950 text-white font-bold hover:bg-slate-900 transition-colors shadow-xl">
            Get in touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Mission />
      <ServicesGrid />
      <Process />
      <CTA />
    </>
  );
}
