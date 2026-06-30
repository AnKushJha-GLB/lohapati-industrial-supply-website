export default function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden bg-coal py-20 text-white sm:py-24">
      <div className="absolute inset-0 bg-grid bg-[length:36px_36px] opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(249,115,22,0.25),transparent_30%)]" />
      <div className="container-shell relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{text}</p>}
      </div>
    </section>
  );
}
