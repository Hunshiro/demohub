import InstructionsFooter from "../components/dashboard/InstructionsFooter";
import { instructionGuidelines, instructionSummary } from "../data/instructionsData";

function InstructionsPage() {
  return (
    <div className="bg-background text-on-background selection:bg-primary-fixed">
      <header className="glass-header fixed top-0 z-50 w-full shadow-[0_20px_40px_rgba(0,86,198,0.08)]">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <a
              className="material-symbols-outlined rounded-full p-2 text-slate-500 transition-all hover:bg-blue-50/50 active:scale-90"
              href="#mock-tests"
            >
              arrow_back
            </a>
            <span className="font-headline text-xl font-bold tracking-tight text-slate-900">
              PrepMagnet
            </span>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-8 md:flex">
              <a className="font-headline text-sm font-medium text-slate-500 transition-all hover:text-slate-900" href="#dashboard">
                Dashboard
              </a>
              <a className="font-headline text-sm font-medium text-slate-500 transition-all hover:text-slate-900" href="#dashboard">
                Practice
              </a>
              <a className="font-headline text-sm font-semibold text-blue-600 transition-all" href="#mock-tests">
                Mock Tests
              </a>
            </nav>
            <span className="material-symbols-outlined cursor-pointer text-slate-500">help_outline</span>
          </div>
        </div>
      </header>

      <main className="px-4 pb-20 pt-24">
        <div className="mx-auto max-w-[900px]">
          <nav className="mb-6 flex items-center gap-2 text-sm font-medium font-label">
            <span className="text-on-surface-variant/60">Dashboard</span>
            <span className="material-symbols-outlined text-xs text-on-surface-variant/40">chevron_right</span>
            <span className="text-on-surface-variant/60">Mock Tests</span>
            <span className="material-symbols-outlined text-xs text-on-surface-variant/40">chevron_right</span>
            <span className="font-semibold text-primary">Instructions</span>
          </nav>

          <div className="mb-12">
            <h1 className="mb-3 font-headline text-5xl font-bold leading-tight tracking-tighter text-on-surface">
              Test Instructions
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-on-surface-variant">
              Please read all instructions carefully before starting the test. Ensure you are in a quiet environment with a stable internet connection.
            </p>
          </div>

          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {instructionSummary.map((item) => (
              <div
                key={item.label}
                className="bento-card flex flex-col items-center rounded-lg border border-outline-variant/15 p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${item.iconClass}`}>
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <span className="mb-1 text-sm uppercase tracking-widest text-on-surface-variant">
                  {item.label}
                </span>
                <span className="font-headline text-3xl font-bold text-on-surface">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mb-8 overflow-hidden rounded-xl border border-outline-variant/10 bg-surface-container-lowest shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div className="p-8 md:p-12">
              <h2 className="mb-8 flex items-center gap-3 font-headline text-2xl font-bold text-on-surface">
                <span className="h-8 w-1 rounded-full bg-primary" />
                General Guidelines
              </h2>
              <ul className="space-y-6">
                {instructionGuidelines.map((guideline, index) => (
                  <li key={guideline} className="flex items-start gap-4">
                    <span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                    <p className="leading-relaxed text-on-surface-variant">
                      {index === 0 ? (
                        <>
                          Do not <span className="font-semibold text-on-surface">refresh the page</span> during the test. Refreshing may result in loss of progress or immediate submission.
                        </>
                      ) : index === 1 ? (
                        <>
                          Each question has <span className="font-semibold text-on-surface">only one correct answer</span>. Choose the most appropriate option based on your knowledge.
                        </>
                      ) : index === 2 ? (
                        <>
                          You can <span className="font-semibold text-on-surface">mark questions for review</span> to revisit them later using the navigation panel during the test.
                        </>
                      ) : index === 3 ? (
                        <>
                          The timer will <span className="font-semibold text-on-surface">auto-submit</span> your responses as soon as the allocated 60 minutes are over.
                        </>
                      ) : (
                        <>
                          <span className="font-semibold text-error">Do not switch tabs</span> or minimize the browser. Our system monitors tab switching and may result in auto-submission for security purposes.
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-12 flex items-center gap-4 rounded-lg border border-[#FFE0A3] bg-[#FFF9EB] p-5">
            <span className="material-symbols-outlined icon-filled text-[#A27C00]">warning</span>
            <p className="text-sm font-medium text-[#7A5D00]">
              Once the test starts, the timer cannot be paused. Ensure you have a distraction-free window of 60 minutes.
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            <label className="group flex cursor-pointer items-center gap-3 select-none">
              <input className="h-6 w-6 cursor-pointer rounded-md border-outline-variant text-primary transition-all focus:ring-primary/20" type="checkbox" />
              <span className="font-medium text-on-surface-variant transition-colors group-hover:text-on-surface">
                I have read and understood all the instructions
              </span>
            </label>
            <div className="flex w-full max-w-xs flex-col items-center gap-4">
              <a className="w-full rounded-full bg-primary px-10 py-5 text-center font-label text-sm font-bold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(0,86,198,0.2)] transition-all hover:bg-primary-container active:scale-95" href="#quiz">
                Start Test
              </a>
              <a className="py-2 text-sm font-medium text-on-surface-variant transition-colors hover:text-primary" href="#mock-tests">
                Back to Tests
              </a>
            </div>
          </div>
        </div>
      </main>

      <InstructionsFooter />
    </div>
  );
}

export default InstructionsPage;
