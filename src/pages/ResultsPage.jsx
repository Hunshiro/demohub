import ResultsFooter from "../components/dashboard/ResultsFooter";
import { distribution, resultsHero, resultsStats, subjectBreakdown, timeAnalysisBars } from "../data/resultsData";
import { cn } from "../utils/cn";

function ResultsPage() {
  return (
    <div className="bg-surface font-body text-on-surface selection:bg-primary-fixed">
      <nav className="fixed top-0 z-50 flex h-20 w-full items-center justify-between bg-slate-50/50 px-8 shadow-[0_20px_40px_rgba(0,86,198,0.08)] backdrop-blur-xl">
        <div className="font-headline text-2xl font-bold tracking-tighter text-blue-700">
          PrepMagnet
        </div>
        <div className="hidden items-center space-x-12 font-headline font-medium tracking-tight md:flex">
          <a className="text-slate-500 transition-colors hover:text-blue-500" href="#dashboard">Dashboard</a>
          <a className="border-b-2 border-blue-600 pb-1 text-blue-700" href="#mock-tests">Tests</a>
          <a className="text-slate-500 transition-colors hover:text-blue-500" href="#results">Analysis</a>
          <a className="text-slate-500 transition-colors hover:text-blue-500" href="#">Resources</a>
        </div>
        <div className="flex items-center space-x-6">
          <button className="material-symbols-outlined rounded-full p-2 text-slate-500 transition-all hover:bg-blue-50/50">notifications</button>
          <button className="material-symbols-outlined rounded-full p-2 text-slate-500 transition-all hover:bg-blue-50/50">account_circle</button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl space-y-20 px-6 pb-24 pt-32">
        <section className="relative flex flex-col items-center justify-center">
          <div className="absolute -top-24 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute -right-20 top-10 -z-10 h-80 w-80 rounded-full bg-secondary/5 blur-[80px]" />
          <div className="glass-card nebula-glow w-full max-w-2xl rounded-xl border border-white/40 p-12 text-center transition-transform duration-500 hover:scale-[1.01]">
            <p className="mb-4 font-headline text-sm font-bold uppercase tracking-widest text-primary">
              {resultsHero.label}
            </p>
            <h1 className="text-glow mb-4 font-headline text-[7rem] font-bold leading-none tracking-tighter text-on-surface">
              {resultsHero.score} <span className="text-3xl text-outline-variant">/ {resultsHero.total}</span>
            </h1>
            <div className="mt-8 flex items-center justify-center gap-12">
              <div className="text-center">
                <p className="mb-1 text-xs font-medium uppercase tracking-widest text-outline-variant">Rank</p>
                <p className="font-headline text-3xl font-bold text-on-surface">{resultsHero.rank}</p>
              </div>
              <div className="h-12 w-px bg-outline-variant/30" />
              <div className="text-center">
                <p className="mb-1 text-xs font-medium uppercase tracking-widest text-outline-variant">Percentile</p>
                <p className="font-headline text-3xl font-bold text-secondary">{resultsHero.percentile}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-4 rounded-full border border-white bg-surface-container-low px-8 py-4">
            <span className="material-symbols-outlined icon-filled rounded-full bg-primary/10 p-2 text-primary">auto_awesome</span>
            <p className="font-headline text-lg font-semibold">{resultsHero.feedback} ??</p>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {resultsStats.map((item) => (
            <div
              key={item.label}
              className={cn(
                "group rounded-lg border border-transparent bg-surface-container-lowest p-8 transition-all nebula-glow",
                item.borderHover,
              )}
            >
              <span className={cn("material-symbols-outlined mb-4 block transition-transform group-hover:scale-110", item.iconClass, "icon-filled")}>
                {item.icon}
              </span>
              <p className="mb-1 text-sm font-medium text-outline">{item.label}</p>
              <h3 className="font-headline text-4xl font-bold text-on-surface">{item.value}</h3>
            </div>
          ))}
        </section>

        <section className="space-y-8 rounded-xl bg-surface-container-low p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-headline text-2xl font-bold">Question Distribution</h2>
            <div className="flex flex-wrap gap-6 text-sm font-medium">
              {distribution.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className={cn("h-3 w-3 rounded-full", item.color)} />
                  {item.value} {item.label}
                </div>
              ))}
            </div>
          </div>
          <div className="flex h-6 w-full overflow-hidden rounded-full bg-surface-container-high ring-8 ring-white/50">
            {distribution.map((item) => (
              <div key={item.label} className={cn("h-full transition-all duration-1000", item.color)} style={{ width: item.width }} />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest p-10 nebula-glow">
            <div className="mb-12 flex items-start justify-between">
              <div>
                <h2 className="mb-1 font-headline text-2xl font-bold">Time Analysis</h2>
                <p className="text-sm text-outline">Efficiency metrics per section</p>
              </div>
              <span className="material-symbols-outlined rounded-xl bg-primary/5 p-3 text-primary">timer</span>
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-outline-variant">Total Time</p>
                <p className="font-headline text-4xl font-bold">01:45:22</p>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-outline-variant">Avg / Question</p>
                <p className="font-headline text-4xl font-bold text-primary">42s</p>
              </div>
            </div>
            <div className="mt-12 flex h-32 w-full items-end gap-1">
              {timeAnalysisBars.map((heightClass, index) => (
                <div
                  key={index}
                  className={cn(
                    "w-full rounded-t-sm transition-all duration-700",
                    index % 3 === 0 ? "bg-primary/30" : index % 2 === 0 ? "bg-primary/10" : "bg-primary/20",
                    heightClass,
                  )}
                />
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-surface-container-lowest p-10 nebula-glow">
            <h2 className="mb-8 font-headline text-2xl font-bold">Subject Breakdown</h2>
            <div className="space-y-6">
              {subjectBreakdown.map((item) => (
                <div key={item.title} className={cn("group rounded-lg border-l-4 bg-surface-container-low p-6 transition-colors hover:bg-white", item.color)}>
                  <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                    <span className="font-headline text-xl font-bold">{item.title}</span>
                    <span className={cn("font-bold", item.textColor)}>{item.accuracy}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-outline">
                    <span>{item.attempted}</span>
                    <span>{item.points}</span>
                  </div>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
                    <div className={cn("h-full rounded-full", item.textColor.replace("text", "bg"), item.width)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col items-center justify-center gap-6 pt-12 md:flex-row">
          <button className="rounded-lg bg-gradient-to-r from-primary to-primary-container px-10 py-5 font-headline text-sm font-bold uppercase tracking-widest text-white shadow-[0_10px_30px_rgba(0,86,198,0.3)] transition-all duration-200 hover:scale-105 active:scale-95">
            View Detailed Analysis
          </button>
          <a className="rounded-lg border-2 border-outline-variant/30 bg-white px-8 py-5 font-headline text-sm font-bold uppercase tracking-widest text-on-surface transition-all hover:bg-surface-container-low active:scale-95" href="#quiz">
            Retake Test
          </a>
          <a className="rounded-lg border-2 border-outline-variant/30 bg-white px-8 py-5 font-headline text-sm font-bold uppercase tracking-widest text-on-surface transition-all hover:bg-surface-container-low active:scale-95" href="#dashboard">
            Back to Dashboard
          </a>
        </section>
      </main>

      <ResultsFooter />
    </div>
  );
}

export default ResultsPage;
