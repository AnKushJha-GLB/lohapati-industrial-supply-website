import { ArrowUp, MessageCircle } from 'lucide-react';
import useScrollPosition from '../hooks/useScrollPosition.js';
import { business } from '../utils/siteData.js';

export default function FloatingActions() {
  const showTop = useScrollPosition(420);

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
      {showTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="grid h-12 w-12 place-items-center rounded-full bg-slate-900 text-white shadow-lg transition hover:bg-ember"
        >
          <ArrowUp size={20} />
        </button>
      )}
      <a
        aria-label="Chat on WhatsApp"
        href={`https://wa.me/${business.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="grid h-14 w-14 place-items-center rounded-full bg-green-500 text-white shadow-lg transition hover:bg-green-600"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
