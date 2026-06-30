import PageHeader from '../components/PageHeader.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { team } from '../utils/siteData.js';

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About us" title="A hardware supply partner built on dependable stock and straight answers." text="Lohapati Industrial Supply Co. serves builders, plants, maintenance teams, and trade professionals who need quality materials without delays." />

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
          <div
            className="min-h-[420px] rounded-lg bg-cover bg-center shadow-industrial"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1100&q=80')" }}
          />
          <div>
            <SectionHeader eyebrow="Company story" title="From a local counter shop to a full-service industrial supplier." />
            <p className="mt-5 leading-8 text-slate-600">
              We started with a simple promise: keep essential hardware close to the people doing the work. Today our operation supports contractors, factories, facilities teams, and builders with a deep catalog of tools, materials, and job-site consumables.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Our strength is practical knowledge. We understand which products need certified ratings, which alternatives are field-tested, and which items must be available before crews lose a day.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          <article className="card p-8">
            <p className="eyebrow">Mission</p>
            <h2 className="mt-3 text-2xl font-extrabold">Deliver the right materials with speed, accuracy, and accountability.</h2>
            <p className="mt-4 leading-8 text-slate-600">We help customers protect schedules by combining dependable inventory, skilled sourcing, and transparent service.</p>
          </article>
          <article className="card p-8">
            <p className="eyebrow">Vision</p>
            <h2 className="mt-3 text-2xl font-extrabold">Become the most trusted supply house for industrial and construction teams.</h2>
            <p className="mt-4 leading-8 text-slate-600">We aim to be known for expertise, fulfillment reliability, and long-term relationships with serious professionals.</p>
          </article>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeader center eyebrow="Experience and expertise" title="A team fluent in specs, sourcing, and site realities." text="Our specialists support product matching, alternatives, bulk order planning, and contractor account management." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article key={member.name} className="card overflow-hidden">
                <div className="h-48 bg-slate-200 bg-grid bg-[length:24px_24px]" />
                <div className="p-5">
                  <h3 className="text-lg font-extrabold">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-ember">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
