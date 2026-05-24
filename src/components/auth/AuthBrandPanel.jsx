import { authFeatures } from "../../data/authData";

function AuthBrandPanel() {
  return (
    <section className="auth-brand-panel relative hidden h-full overflow-hidden lg:flex lg:w-2/5 lg:flex-col lg:justify-between">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.16),_transparent_34%)]" />
      <div className="relative z-10 flex h-full flex-col justify-between p-8 xl:p-10">
        <div>
          <div className="mb-5 inline-flex items-center rounded-full border border-blue-100 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-600 shadow-sm backdrop-blur">
            PrepMagnet
          </div>
          <h1 className="font-headline text-4xl font-bold leading-[0.95] tracking-tighter text-slate-900 xl:text-5xl">
            Crack Exams
            <br />
            with Smart Practice
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600 xl:text-[15px]">
            Fast mock tests, cleaner insights, less friction.
          </p>
        </div>

        <div className="relative my-5 xl:my-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/65 p-5 shadow-[0_25px_60px_rgba(59,130,246,0.14)] backdrop-blur-xl xl:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">Live Practice</p>
                <h2 className="mt-2 font-headline text-xl font-bold text-slate-900 xl:text-2xl">Study Momentum</h2>
              </div>
              <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
                <span className="material-symbols-outlined icon-filled">query_stats</span>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-50 p-3 xl:p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Mocks</p>
                <p className="mt-2 font-headline text-xl font-bold text-slate-900 xl:text-2xl">128</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3 xl:p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Accuracy</p>
                <p className="mt-2 font-headline text-xl font-bold text-blue-600 xl:text-2xl">92%</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3 xl:p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Growth</p>
                <p className="mt-2 font-headline text-xl font-bold text-emerald-600 xl:text-2xl">+18%</p>
              </div>
            </div>

            <div className="rounded-3xl bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] p-4 xl:p-5">
              <div className="mb-4 flex h-28 items-end gap-2 overflow-hidden rounded-2xl bg-white/60 px-3 pb-3 pt-4 xl:h-32">
                <div className="w-full rounded-t-2xl bg-blue-100" style={{ height: "34%" }} />
                <div className="w-full rounded-t-2xl bg-blue-200" style={{ height: "22%" }} />
                <div className="w-full rounded-t-2xl bg-blue-500" style={{ height: "52%" }} />
                <div className="w-full rounded-t-2xl bg-blue-300" style={{ height: "30%" }} />
                <div className="w-full rounded-t-2xl bg-blue-400" style={{ height: "66%" }} />
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Today&apos;s Focus</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 xl:text-base">Data Structures Sprint</p>
                </div>
                <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  Ready
                </div>
              </div>
            </div>
          </div>
        </div>

        <ul className="space-y-3 xl:space-y-4">
          {authFeatures.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/80 text-blue-600 shadow-sm">
                <span className="material-symbols-outlined icon-filled text-[20px]">check_circle</span>
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default AuthBrandPanel;
