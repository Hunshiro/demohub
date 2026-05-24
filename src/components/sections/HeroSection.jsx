function HeroSection() {
  return (
    <header className="mesh-gradient-animated relative flex min-h-screen items-center overflow-hidden py-32 md:py-40 lg:py-48">
      <div className="absolute left-10 top-1/4 h-64 w-64 animate-pulse rounded-full bg-primary/10 blur-[100px]" />
      <div className="absolute bottom-1/4 right-10 h-80 w-80 animate-pulse rounded-full bg-secondary/10 blur-[100px] delay-700" />

      <div className="glass-card absolute right-[15%] top-[20%] z-0 hidden rounded-[1.5rem] p-6 shadow-2xl lg:block animate-float">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
            <span className="material-symbols-outlined text-sm">trending_up</span>
          </div>
          <div className="h-2 w-24 overflow-hidden rounded-full bg-primary/10">
            <div className="h-full w-3/4 bg-primary" />
          </div>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
          Efficiency Rate
        </p>
        <p className="font-headline text-xl font-bold text-primary">94.8%</p>
      </div>

      <div className="glass-card absolute bottom-[25%] left-[12%] z-0 hidden rounded-[1.5rem] p-5 shadow-xl lg:block animate-float-delayed">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            <div className="h-8 w-8 rounded-full bg-secondary ring-2 ring-white/50" />
            <div className="h-8 w-8 rounded-full bg-tertiary ring-2 ring-white/50" />
          </div>
          <div className="text-[10px] font-bold text-on-surface-variant">
            Active Learners
          </div>
        </div>
      </div>

      <div className="glass-card absolute left-[8%] top-[40%] hidden h-16 w-16 items-center justify-center rounded-full md:flex animate-float-slow">
        <span className="material-symbols-outlined text-secondary">psychology</span>
      </div>

      <div className="glass-card absolute bottom-[15%] right-[20%] hidden h-24 w-24 items-center justify-center rounded-[1.5rem] opacity-60 md:flex animate-float">
        <span className="material-symbols-outlined text-4xl text-primary">
          rocket_launch
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="mb-8 inline-block rounded-full border border-white bg-white/50 px-6 py-2 text-xs font-bold uppercase tracking-[0.25em] text-primary shadow-sm backdrop-blur-md">
            Tactical Precision Learning
          </span>
          <h1 className="headline-glow text-gradient mb-10 font-headline text-5xl font-bold leading-[0.9] tracking-tighter sm:text-6xl md:text-8xl lg:text-9xl">
            Master Exams <br />
            with Precision
          </h1>
          <p className="mb-14 max-w-2xl text-lg font-light leading-relaxed text-on-surface-variant md:text-2xl">
            Elevate your preparation with data-driven insights, adaptive mock
            exams, and an ethereal learning experience designed for elite
            performance.
          </p>
          <div className="flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row sm:gap-6">
            <a className="flex items-center justify-center gap-3 rounded-[1.5rem] bg-primary px-10 py-5 font-headline text-lg font-bold text-white transition-all hover:scale-105 hover:shadow-hero md:px-12 md:py-6 md:text-xl" href="#auth">
              Start Mock
              <span className="material-symbols-outlined">rocket_launch</span>
            </a>
            <button className="rounded-[1.5rem] border border-white bg-white/40 px-10 py-5 font-headline text-lg font-bold backdrop-blur-xl transition-all hover:bg-white/60 md:px-12 md:py-6 md:text-xl">
              Explore Courses
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeroSection;
