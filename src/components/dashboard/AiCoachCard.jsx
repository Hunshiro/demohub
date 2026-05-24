function AiCoachCard() {
  return (
    <section className="group tactical-border relative overflow-hidden rounded-xl bg-primary/5 p-8">
      <div className="absolute -right-4 -top-4 scale-150 opacity-10 transition-transform duration-700 group-hover:rotate-12">
        <span className="material-symbols-outlined text-9xl text-primary">psychology</span>
      </div>
      <div className="relative z-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <h3 className="font-headline text-lg font-bold">AI Coach Insights</h3>
        </div>
        <p className="text-sm leading-relaxed text-on-surface-variant">
          Based on your recent tests, your "Time Management" in Geometry needs attention. You are spending <span className="font-bold text-primary">2.4x</span> more time than the top 5% of users.
        </p>
        <div className="space-y-3">
          <div className="tactical-border flex cursor-pointer items-center gap-3 rounded-lg bg-white/60 p-3 backdrop-blur transition-all hover:bg-white">
            <span className="material-symbols-outlined text-primary">bolt</span>
            <span className="text-xs font-bold">Quick Lesson: Probability Rules</span>
          </div>
          <div className="tactical-border flex cursor-pointer items-center gap-3 rounded-lg bg-white/60 p-3 backdrop-blur transition-all hover:bg-white">
            <span className="material-symbols-outlined text-secondary">track_changes</span>
            <span className="text-xs font-bold">Try 5 Accuracy Drills</span>
          </div>
        </div>
        <button className="group flex w-full items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-widest text-primary">
          Full Analysis Report
          <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
        </button>
      </div>
    </section>
  );
}

export default AiCoachCard;
