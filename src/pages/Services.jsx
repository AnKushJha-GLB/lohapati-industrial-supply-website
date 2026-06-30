import PageHeader from '../components/PageHeader.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { services } from '../utils/siteData.js';

const customServices = [
  'Contractor account setup and recurring order plans',
  'Custom sourcing for hard-to-find industrial parts',
  'Material takeoff support for common job-site essentials',
  'Scheduled delivery windows and urgent dispatch coordination',
  'Brand substitution recommendations when stock is constrained',
  'Bulk packaging, labeling, and order staging for multi-site crews',
];

export default function Services() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Hardware, materials, tools, and procurement support under one roof." text="A practical supply platform for contractors, maintenance teams, workshops, and industrial buyers." />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeader eyebrow="Core supply lines" title="Built around the everyday needs of professional crews." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 section-pad text-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1fr]">
          <SectionHeader light eyebrow="Custom services" title="Procurement support shaped around your project rhythm." text="When your job needs more than shelf stock, our team helps coordinate sourcing, staging, delivery, and account-level purchasing." />
          <div className="grid gap-4 sm:grid-cols-2">
            {customServices.map((item) => (
              <article key={item} className="dark-card p-5">
                <p className="text-sm font-bold leading-7">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
