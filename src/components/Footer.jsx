import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { business, navLinks } from '../utils/siteData.js';

export default function Footer() {
  return (
    <footer className="bg-coal text-slate-300">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="text-2xl font-extrabold text-white">{business.name}</Link>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Premium hardware, industrial tools, and construction materials for contractors, workshops, and serious builders.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, index) => (
              <a key={index} href="#" className="grid h-10 w-10 place-items-center rounded-md bg-white/10 text-white transition hover:bg-ember" aria-label="Social link">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Pages</h2>
          <div className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-sm transition hover:text-ember">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Contact</h2>
          <div className="mt-5 grid gap-4 text-sm">
            <a className="flex gap-3 transition hover:text-ember" href={`tel:${business.phone}`}><Phone size={18} /> {business.phone}</a>
            <a className="flex gap-3 transition hover:text-ember" href={`mailto:${business.email}`}><Mail size={18} /> {business.email}</a>
            <p className="flex gap-3"><MapPin size={18} className="shrink-0" /> {business.address}</p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Business Hours</h2>
          <p className="mt-5 text-sm text-slate-400">{business.hours}</p>
          <Link to="/contact" className="mt-6 inline-flex rounded-md bg-ember px-4 py-3 text-sm font-bold text-white transition hover:bg-copper">
            Request a Quote
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © 2026 {business.name}. All rights reserved.
      </div>
    </footer>
  );
}
