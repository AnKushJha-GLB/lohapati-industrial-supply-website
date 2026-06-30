import emailjs from '@emailjs/browser';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { emailjsConfig } from '../utils/emailjsConfig.js';
import { business } from '../utils/siteData.js';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setStatus({ type: '', message: '' });

    try {
      if (Object.values(emailjsConfig).some((value) => value.startsWith('YOUR_'))) {
        throw new Error('EmailJS environment variables are not configured.');
      }

      await emailjs.send(emailjsConfig.serviceId, emailjsConfig.templateId, form, {
        publicKey: emailjsConfig.publicKey,
      });

      setStatus({ type: 'success', message: 'Your message was sent successfully. Our team will respond soon.' });
      setForm(initialForm);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong while sending your message. Please try again.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Contact" title="Send your material list or project inquiry." text="Tell us what you need, when you need it, and where it has to go." />

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1fr]">
          <div className="grid gap-5">
            <InfoCard icon={MapPin} title="Business Address" text={business.address} />
            <InfoCard icon={Phone} title="Phone Number" text={business.phone} href={`tel:${business.phone}`} />
            <InfoCard icon={Mail} title="Email Address" text={business.email} href={`mailto:${business.email}`} />
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Lohapati Industrial Supply Co. location map"
                src="https://www.google.com/maps?q=Houston%20TX%20Industrial%20Park&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" value={form.name} onChange={updateField} required />
              <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={updateField} required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={updateField} required className="sm:col-span-2" />
              <label className="sm:col-span-2">
                <span className="text-sm font-bold text-slate-800">Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  required
                  rows="6"
                  className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-ember focus:ring-4 focus:ring-orange-100"
                />
              </label>
            </div>

            {status.message && (
              <p className={`mt-5 rounded-md px-4 py-3 text-sm font-semibold ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {status.message}
              </p>
            )}

            <button type="submit" disabled={isSending} className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = 'text', value, onChange, required, className = '' }) {
  return (
    <label className={className}>
      <span className="text-sm font-bold text-slate-800">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-ember focus:ring-4 focus:ring-orange-100"
      />
    </label>
  );
}

function InfoCard({ icon: Icon, title, text, href }) {
  const content = (
    <>
      <div className="grid h-12 w-12 place-items-center rounded-md bg-orange-100 text-ember">
        <Icon size={22} />
      </div>
      <div>
        <h2 className="font-extrabold text-slate-950">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </>
  );

  return href ? (
    <a href={href} className="card flex gap-4 p-5">
      {content}
    </a>
  ) : (
    <article className="card flex gap-4 p-5">{content}</article>
  );
}
