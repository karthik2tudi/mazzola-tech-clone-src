import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";
import { companyInfo } from "../mock";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.08),transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center font-black text-white text-lg">A</div>
              <div>
                <div className="text-white font-black text-[17px] whitespace-nowrap">AKHONA SERVICES</div>
                <div className="text-orange-400 text-[11px] font-semibold tracking-widest whitespace-nowrap">ONE CALL DOES IT ALL</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              IT solutions, support, and consulting for residential and commercial clients across the Tri-County Area and beyond.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {[Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-full border border-white/10 hover:border-orange-500/50 flex items-center justify-center text-slate-300 hover:text-orange-400 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-widest">COMPANY</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
              <li><Link to="/services" className="hover:text-orange-400">Services</Link></li>
              <li><Link to="/our-team" className="hover:text-orange-400">Our Team</Link></li>
              <li><Link to="/reviews" className="hover:text-orange-400">Reviews</Link></li>
              <li><Link to="/careers" className="hover:text-orange-400">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-widest">SERVICES</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><Link to="/services" className="hover:text-orange-400">Managed IT</Link></li>
              <li><Link to="/services" className="hover:text-orange-400">Cloud</Link></li>
              <li><Link to="/services" className="hover:text-orange-400">Cybersecurity</Link></li>
              <li><Link to="/services" className="hover:text-orange-400">Network & Internet</Link></li>
              <li><Link to="/services" className="hover:text-orange-400">Artificial Intelligence</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-widest">GET IN TOUCH</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <a href={`tel:${companyInfo.phoneRaw}`} className="hover:text-orange-400">{companyInfo.phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-orange-400">{companyInfo.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>{companyInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">© {new Date().getFullYear()} Akhona Services, LLC. All rights reserved.</p>
          <div className="flex items-center gap-5 text-slate-500 text-xs">
            <a href="#" className="hover:text-orange-400">Privacy Policy</a>
            <a href="#" className="hover:text-orange-400">Terms of Service</a>
            <a href="#" className="hover:text-orange-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
