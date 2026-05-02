import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { commercialReviews, residentialReviews } from "../mock";
import { useToast } from "../hooks/use-toast";
import RevealCard from "../components/ui/reveal-card";

export default function Reviews() {
  const [tab, setTab] = useState("commercial");
  const [page, setPage] = useState(0);
  const list = tab === "commercial" ? commercialReviews : residentialReviews;
  const perPage = 6;
  const pages = Math.ceil(list.length / perPage);
  const visible = list.slice(page * perPage, (page + 1) * perPage);
  const { toast } = useToast();

  const [form, setForm] = useState({ name: "", company: "", title: "", review: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.review) {
      toast({ title: "Missing info", description: "Please fill in your name and review." });
      return;
    }
    toast({ title: "Review submitted ✨", description: "Thank you! We'll publish it shortly." });
    setForm({ name: "", company: "", title: "", review: "" });
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950">
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.15),transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="text-orange-400 font-bold tracking-widest text-xs">REVIEWS</span>
          <h1 className="text-white font-black text-5xl md:text-6xl tracking-tight mt-3">
            Residential and Commercial <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Reviews</span>
          </h1>
          <div className="flex items-center justify-center gap-1 mt-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
            ))}
            <span className="text-slate-300 ml-2 text-sm">Rated 5.0 — based on verified client feedback</span>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-center gap-2 mb-10">
            {[
              { k: "commercial", label: "Commercial" },
              { k: "residential", label: "Residential" },
            ].map((t) => (
              <button
                key={t.k}
                onClick={() => { setTab(t.k); setPage(0); }}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  tab === t.k
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                }`}
              >
                {t.label} Testimonials
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((r, i) => (
              <RevealCard key={i} delay={i * 80} from="right" className="relative rounded-2xl p-6 bg-gradient-to-b from-slate-900/70 to-slate-900/20 border border-white/10 hover:border-orange-500/40 transition-colors">
                <Quote className="absolute top-5 right-5 w-8 h-8 text-orange-500/20" />
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="w-4 h-4 fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{r.text}</p>
                <div className="mt-5 pt-5 border-t border-white/5">
                  <div className="text-white font-bold">{r.name}</div>
                  <div className="text-orange-400 text-xs font-semibold">{r.title || r.location}</div>
                </div>
              </RevealCard>
            ))}
          </div>

          {pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="h-10 w-10 rounded-full border border-white/10 text-white disabled:opacity-30 hover:bg-white/5">
                <ChevronLeft className="w-4 h-4 mx-auto" />
              </button>
              {Array.from({ length: pages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i)} className={`h-10 w-10 rounded-full font-bold text-sm ${page === i ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white" : "bg-white/5 text-slate-300 border border-white/10"}`}>
                  {i + 1}
                </button>
              ))}
              <button onClick={() => setPage(Math.min(pages - 1, page + 1))} disabled={page === pages - 1} className="h-10 w-10 rounded-full border border-white/10 text-white disabled:opacity-30 hover:bg-white/5">
                <ChevronRight className="w-4 h-4 mx-auto" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <div className="rounded-3xl p-8 md:p-10 bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-white/10">
            <h2 className="text-white font-black text-3xl">Send us your review</h2>
            <p className="text-slate-400 mt-2">Share your experience. It means a lot!</p>
            <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 mt-6">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company" className="bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title / Role" className="sm:col-span-2 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <textarea value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} rows="4" placeholder="Your review" className="sm:col-span-2 bg-white/5 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none" />
              <button className="sm:col-span-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 transition-all">Submit Review</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
