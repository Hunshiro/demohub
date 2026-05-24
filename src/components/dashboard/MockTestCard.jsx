import { cn } from "../../utils/cn";

function MockTestCard({ test }) {
  if (test.featured) {
    return (
      <a
        className="group relative cursor-pointer overflow-hidden rounded-lg bg-white p-8 tactical-border transition-all duration-300 hover:border-primary/20 nebula-glow md:col-span-2"
        href="#test-instructions"
      >
        <div className="flex h-full flex-col items-center gap-8 md:flex-row">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-container-low shadow-inner md:w-2/5">
            <img alt={test.title} className="h-full w-full object-cover mix-blend-multiply opacity-90" src={test.image} />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
          </div>
          <div className="flex-1">
            <div className="mb-4 flex items-start justify-between gap-4">
              <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                {test.badge}
              </span>
              <div className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-amber-600 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span className="text-[10px] font-black uppercase tracking-widest">{test.expertLabel}</span>
              </div>
            </div>
            <h3 className="mb-3 font-headline text-2xl font-bold leading-tight transition-colors group-hover:text-primary">
              {test.title}
            </h3>
            <p className="mb-6 text-sm font-medium leading-relaxed text-on-surface-variant">{test.description}</p>
            <div className="mb-8 flex items-center gap-6 text-on-surface-variant">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">description</span>
                <span className="text-xs font-bold">{test.questions}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">timer</span>
                <span className="text-xs font-bold">{test.duration}</span>
              </div>
            </div>
            <span className="inline-flex rounded-full bg-on-surface px-10 py-4 text-xs font-black uppercase tracking-widest text-white shadow-xl transition-colors duration-300 group-hover:bg-primary">
              {test.cta}
            </span>
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      className="group relative cursor-pointer overflow-hidden rounded-lg bg-white p-8 tactical-border transition-all duration-300 hover:border-primary/30 nebula-glow"
      href="#test-instructions"
    >
      <div className={cn("absolute right-0 top-0 -mr-8 -mt-8 h-24 w-24 rounded-bl-full transition-colors", test.accentGlow)} />
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className={cn("rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest", test.examClass)}>
          {test.exam}
        </span>
        <div className={cn("flex items-center gap-1.5 rounded-full px-3 py-1", test.difficultyClass)}>
          <span className={cn("h-1.5 w-1.5 rounded-full", test.dotClass)} />
          <span className="text-[10px] font-black uppercase tracking-widest">{test.difficulty}</span>
        </div>
      </div>
      <h3 className="mb-4 font-headline text-xl font-bold leading-tight transition-colors group-hover:text-primary">
        {test.title}
      </h3>
      <div className="mb-8 flex items-center gap-6 text-on-surface-variant">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-lg opacity-60">quiz</span>
          <span className="text-xs font-bold">{test.questions}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-lg opacity-60">schedule</span>
          <span className="text-xs font-bold">{test.duration}</span>
        </div>
      </div>
      <span className="inline-flex w-full justify-center rounded-full bg-gradient-to-r from-primary to-primary-container py-4 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-primary/20 transition-all duration-200 group-hover:scale-[1.02]">
        Start Test
      </span>
    </a>
  );
}

export default MockTestCard;
