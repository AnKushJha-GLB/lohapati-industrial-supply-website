export default function SectionHeader({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`max-w-3xl animate-in ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-slate-950'}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-base leading-8 ${light ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>}
    </div>
  );
}
