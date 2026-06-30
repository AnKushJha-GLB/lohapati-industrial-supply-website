import { X } from 'lucide-react';
import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { galleryItems } from '../utils/siteData.js';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [preview, setPreview] = useState(null);
  const categories = useMemo(() => ['All', ...new Set(galleryItems.map((item) => item.category))], []);
  const filteredItems = activeCategory === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageHeader eyebrow="Gallery" title="A look inside our supply operation." text="Browse product displays, material areas, warehouse staging, and job-site support examples." />

      <section className="section-pad">
        <div className="container-shell">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-md px-4 py-2 text-sm font-bold transition ${
                  activeCategory === category ? 'bg-ember text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:text-ember'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredItems.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setPreview(item)}
                className="group overflow-hidden rounded-lg bg-white text-left shadow-sm ring-1 ring-slate-200"
              >
                <div className="h-56 overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-ember">{item.category}</p>
                  <h2 className="mt-2 text-lg font-extrabold text-slate-950">{item.title}</h2>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {preview && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-lg bg-white">
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setPreview(null)}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white"
            >
              <X size={20} />
            </button>
            <img src={preview.image} alt={preview.title} className="max-h-[78vh] w-full object-cover" />
            <div className="p-5">
              <p className="text-sm font-bold uppercase tracking-widest text-ember">{preview.category}</p>
              <h2 className="mt-2 text-2xl font-extrabold">{preview.title}</h2>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
