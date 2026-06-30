import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroVisual from '../components/HeroVisual.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { business, categories, reasons, services, trustMetrics } from '../utils/siteData.js';

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-coal text-white">
        <div className="absolute inset-0 bg-grid bg-[length:40px_40px] opacity-25" />
        <div className="container-shell relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_0.88fr] lg:items-center lg:py-24">
          <div className="animate-in">
            <p className="eyebrow">Industrial hardware and construction supply</p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
              Built to keep serious projects moving.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Premium tools, materials, fasteners, safety gear, and procurement support for contractors, workshops, and industrial teams.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Request a Quote <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:border-ember hover:text-ember">
                View Services
              </Link>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
              {['Contractor pricing', 'Bulk delivery', 'Certified brands'].map((item) => (
                <span key={item} className="flex items-center gap-2"><CheckCircle2 className="text-ember" size={18} /> {item}</span>
              ))}
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeader eyebrow="Featured services" title="Supply solutions for demanding job sites." text="From single-item counter sales to large recurring orders, our service model is built around speed, clarity, and reliable materials." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 section-pad text-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-start">
          <SectionHeader light eyebrow="Why choose us" title="Industrial reliability with practical trade knowledge." text="We help teams source the right material the first time, protect project schedules, and keep stocked items moving." />
          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <article key={reason.title} className="dark-card p-6">
                  <Icon className="text-ember" size={28} />
                  <h3 className="mt-4 text-lg font-extrabold">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{reason.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeader center eyebrow="Product categories" title="Everything your crew needs, organized for fast sourcing." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article key={category.title} className="card flex items-center justify-between p-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-950">{category.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-steel">{category.count}</p>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-md bg-slate-100 text-ember">
                    <Icon size={24} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-shell grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustMetrics.map((metric) => (
            <article key={metric.label} className="rounded-lg border border-slate-200 p-6 text-center">
              <span className="text-4xl font-extrabold text-ember">{metric.value}</span>
              <p className="mt-2 text-sm font-bold uppercase tracking-widest text-slate-500">{metric.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell overflow-hidden rounded-lg bg-coal">
          <div className="grid lg:grid-cols-[1fr_0.85fr]">
            <div className="p-8 text-white sm:p-10 lg:p-14">
              <p className="eyebrow">Contact preview</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Need a dependable supply partner?</h2>
              <p className="mt-4 max-w-xl leading-8 text-slate-300">
                Send your material list, delivery requirements, or project schedule. Our team will respond with pricing and availability.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link to="/contact" className="btn-primary">Start an Inquiry</Link>
                <a href={`tel:${business.phone}`} className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:border-ember hover:text-ember">
                  {business.phone}
                </a>
              </div>
            </div>
            <div
              className="min-h-[320px] bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581093458791-9d42e51e9693?auto=format&fit=crop&w=1000&q=80')" }}
              aria-label="Hardware warehouse shelves"
            />
          </div>
        </div>
      </section>
    </>
  );
}
