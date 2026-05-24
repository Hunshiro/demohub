function DashboardHero() {
  return (
    <section className="nebula-glow tactical-border relative mb-12 overflow-hidden rounded-xl bg-white p-8 md:p-10">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex-1 space-y-4">
          <h2 className="font-headline text-4xl font-bold leading-tight text-on-surface md:text-5xl">
            Welcome back,
            <br />
            <span className="text-primary">Prabhanshu</span>
          </h2>
          <p className="max-w-md text-lg text-on-surface-variant">
            You&apos;re <span className="font-bold text-primary">72% closer</span> to your goal. Keep the momentum going!
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-4 md:gap-6">
            <button className="rounded-full bg-primary px-8 py-4 font-label text-xs font-bold uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-transform hover:scale-105">
              Resume Study Session
            </button>
            <div className="flex items-center gap-3 rounded-full bg-surface-container-low px-6 py-3">
              <span className="material-symbols-outlined icon-filled text-primary">bolt</span>
              <span className="text-sm font-bold">5 Day Streak</span>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-center md:w-80">
          <div className="relative flex h-48 w-48 items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 192 192">
              <circle className="text-surface-container-highest" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="8" />
              <circle className="text-primary" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.9" strokeDashoffset="154.8" strokeLinecap="round" strokeWidth="12" />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-headline text-4xl font-bold">72%</span>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Goal Progress</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 -z-10 h-60 w-60 rounded-full bg-secondary/5 blur-2xl" />
    </section>
  );
}

export default DashboardHero;
