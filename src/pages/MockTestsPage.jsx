import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import MockTestCard from "../components/dashboard/MockTestCard";
// import MockTestsFooter from "../components/dashboard/MockTestsFooter";
import { mockTestsCards, mockTestsFilters } from "../data/mockTestsData";

const filterGroups = [
  { label: "Exam", icon: "school", options: mockTestsFilters.examOptions },
  { label: "Categories", icon: "assignment", options: mockTestsFilters.categoryOptions },
  { label: "Difficulty", icon: "speed", options: mockTestsFilters.difficultyOptions },
  { label: "Duration", icon: "timer", options: mockTestsFilters.durationOptions },
  { label: "Status", icon: "check_circle", options: mockTestsFilters.statusOptions },
];

function MockTestsPage() {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface">
      <DashboardSidebar currentRoute="mock-tests" />

      <div className="xl:ml-72">
        <DashboardTopbar />

        <main className="min-h-screen px-6 pb-12 pt-8 md:px-8 xl:px-10">
          <div className="mx-auto max-w-screen-2xl">
            <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="relative">
                <h1 className="mb-4 font-headline text-5xl font-black leading-[0.9] tracking-tighter text-on-surface md:text-6xl">
                  Explore
                  <br />
                  <span className="text-primary">Mock Tests</span>
                </h1>
                <p className="max-w-md text-lg font-medium leading-relaxed text-on-surface-variant">
                  Master your upcoming competitive exams with precision-engineered mock sessions curated by industry experts.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex min-w-[180px] flex-col gap-1.5">
                  <label className="ml-4 text-[10px] font-black uppercase tracking-widest text-outline">
                    Sort by
                  </label>
                  <select className="cursor-pointer rounded-full border-none bg-white p-3 px-6 pr-10 text-sm font-bold shadow-sm focus:ring-2 focus:ring-primary/20">
                    {mockTestsFilters.sortOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            </header>

            <div className="magnetar-nova-bar mb-10 flex flex-wrap items-center gap-4 rounded-lg p-4 shadow-xl lg:gap-6">
              <div className="flex flex-1 flex-wrap items-center gap-4">
                {filterGroups.map((group) => (
                  <div key={group.label} className="flex min-w-[140px] flex-col gap-1.5 md:min-w-[160px]">
                    <label className="flex items-center gap-1.5 px-3 text-[10px] font-black uppercase tracking-widest text-primary/70">
                      <span className="material-symbols-outlined text-xs">{group.icon}</span>
                      {group.label}
                    </label>
                    <select className="w-full cursor-pointer rounded-full border-none bg-white/50 p-3 px-4 text-xs font-bold shadow-sm transition-colors hover:bg-white/80 focus:ring-2 focus:ring-primary/20">
                      {group.options.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <button className="mb-0.5 self-end rounded-full border border-primary/20 px-6 py-3 text-[10px] font-black uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-white">
                Clear All Filters
              </button>
            </div>

            <section>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {mockTestsCards.map((test) => (
                  <MockTestCard key={test.title} test={test} />
                ))}
              </div>

              <div className="mt-16 flex flex-col items-center gap-4">
                <button className="group nebula-glow flex items-center gap-3 rounded-full border border-outline-variant/20 bg-white px-12 py-5 transition-all duration-300 hover:border-primary/50">
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant group-hover:text-primary">
                    Load More Mock Tests
                  </span>
                  <span className="material-symbols-outlined text-primary transition-transform group-hover:translate-y-1">
                    expand_more
                  </span>
                </button>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline">
                  Showing 5 of 128 tests available
                </p>
              </div>
            </section>
          </div>
        </main>

        {/* <MockTestsFooter /> */}
      </div>

      <div className="fixed bottom-10 right-10 z-50">
        <button className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/40 transition-all hover:scale-110 active:scale-95">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
}

export default MockTestsPage;
