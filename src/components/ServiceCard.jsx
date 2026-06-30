export default function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="card p-6">
      <div className="grid h-12 w-12 place-items-center rounded-md bg-orange-100 text-ember">
        <Icon size={24} />
      </div>
      <h3 className="mt-5 text-xl font-extrabold text-slate-950">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{service.text}</p>
    </article>
  );
}
