export default function HeroVisual() {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-slate-900 shadow-2xl animate-in-delay lg:min-h-[560px]">
      <div
        className="steel-image absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
        <div className="dark-card p-5">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-300">Ready for site delivery</p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-white">
            <div>
              <span className="block text-2xl font-extrabold">8k+</span>
              <span className="text-xs text-slate-300">SKUs</span>
            </div>
            <div>
              <span className="block text-2xl font-extrabold">24h</span>
              <span className="text-xs text-slate-300">Dispatch</span>
            </div>
            <div>
              <span className="block text-2xl font-extrabold">B2B</span>
              <span className="text-xs text-slate-300">Accounts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
