import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { companyInfo, navLinks } from "../mock";

const Logo = () => (
  <Link to="/" className="group flex items-center gap-3 select-none">
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500 blur-lg opacity-40 group-hover:opacity-70 transition-opacity" />
      <div className="relative h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-orange-500/30">
        A
      </div>
    </div>
    <div className="leading-tight">
      <div className="text-white font-black text-[17px] tracking-tight whitespace-nowrap">AKHONA SERVICES</div>
      <div className="text-orange-400 text-[11px] font-semibold tracking-widest whitespace-nowrap">ONE CALL DOES IT ALL</div>
    </div>
  </Link>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [loc.pathname]);

  const main = navLinks.filter(l => !["Schedule"].includes(l.label));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-slate-950/85 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/30" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1">
            {main.map((l) => {
              const active = loc.pathname === l.path;
              if (l.label === "Schedule") return null;
              return (
                <Link
                  key={l.label}
                  to={l.path}
                  className={`relative px-3.5 py-2 text-[13.5px] font-semibold tracking-wide transition-colors ${
                    active ? "text-orange-400" : "text-slate-200 hover:text-white"
                  }`}
                >
                  {l.label.toUpperCase()}
                  {active && (
                    <span className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-gradient-to-r from-orange-500 to-amber-400 rounded-full" />
                  )}
                </Link>
              );
            })}
            <div className="relative group">
              <button className="flex items-center gap-1 px-3.5 py-2 text-[13.5px] font-semibold tracking-wide text-slate-200 hover:text-white transition-colors">
                SCHEDULE <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl shadow-black/60 p-2 w-52">
                  <Link to="/schedule" className="block px-3 py-2 text-sm text-slate-200 hover:text-orange-400 hover:bg-white/5 rounded-lg">Kickoff Meeting</Link>
                  <Link to="/schedule" className="block px-3 py-2 text-sm text-slate-200 hover:text-orange-400 hover:bg-white/5 rounded-lg">Technical Support</Link>
                  <Link to="/schedule" className="block px-3 py-2 text-sm text-slate-200 hover:text-orange-400 hover:bg-white/5 rounded-lg">Consultation Call</Link>
                </div>
              </div>
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${companyInfo.phoneRaw}`}
              className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              <span className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-sky-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Phone className="w-4 h-4 text-white" />
              </span>
              <span className="text-white font-bold tracking-wide">{companyInfo.phone}</span>
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-6 pt-2 space-y-1 border-t border-white/10 mt-2">
            {navLinks.map(l => (
              <Link
                key={l.label}
                to={l.path}
                className={`block px-4 py-3 rounded-lg font-semibold text-sm ${
                  loc.pathname === l.path ? "text-orange-400 bg-white/5" : "text-slate-200 hover:bg-white/5"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${companyInfo.phoneRaw}`} className="flex items-center gap-3 px-4 py-3 mt-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold">
              <Phone className="w-4 h-4" /> {companyInfo.phone}
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
