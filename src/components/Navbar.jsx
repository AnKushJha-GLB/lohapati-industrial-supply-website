import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { business, navLinks } from '../utils/siteData.js';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition hover:text-ember ${isActive ? 'text-ember' : 'text-slate-200'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-coal/95 backdrop-blur">
      <nav className="container-shell flex h-20 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-md bg-ember text-lg font-black text-white">FL</span>
          <span>
            <span className="block text-lg font-extrabold text-white">{business.name}</span>
            <span className="block text-xs font-semibold uppercase tracking-widest text-slate-400">Lohapati Industrial Supply Co.</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <a href={`tel:${business.phone}`} className="hidden items-center gap-2 rounded-md border border-white/10 px-4 py-2 text-sm font-bold text-white transition hover:border-ember hover:text-ember md:flex">
          <Phone size={16} />
          {business.phone}
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-md border border-white/10 text-white lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-coal lg:hidden">
          <div className="container-shell flex flex-col gap-2 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-bold ${isActive ? 'bg-white/10 text-ember' : 'text-slate-100'}`
                }
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
