import { ongoingTests } from "../../data/dashboardData";

function OngoingTests() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between">
        <h3 className="font-headline text-2xl font-bold">Ongoing Tests</h3>
        <a className="flex items-center gap-1 text-sm font-bold text-primary" href="#">
          View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>

      <div className="scrollbar-hide flex gap-6 overflow-x-auto pb-6">
        {ongoingTests.map((test) => (
          <div key={test.title} className="group flex min-w-[320px] items-center justify-between rounded-lg bg-white p-6 tactical-border transition-all hover:border-primary/30">
            <div className="space-y-3">
              <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${test.tagClass}`}>
                {test.subject}
              </span>
              <h4 className="font-bold">{test.title}</h4>
              <div className="flex items-center gap-4 text-xs font-medium text-on-surface-variant">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-base">schedule</span>
                  {test.timeLeft}
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-base">list_alt</span>
                  {test.progress}
                </span>
              </div>
            </div>
            <button className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform group-hover:scale-110 ${test.buttonClass}`}>
              <span className="material-symbols-outlined icon-filled">play_arrow</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OngoingTests;
