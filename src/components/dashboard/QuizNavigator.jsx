import { cn } from "../../utils/cn";

const stateClasses = {
  answered: "bg-green-500 text-white shadow-sm",
  "not-answered": "bg-error text-white shadow-sm",
  review: "bg-tertiary text-white shadow-sm",
  current: "bg-blue-600 text-white ring-4 ring-blue-100 ring-offset-2",
  idle: "bg-slate-200 text-slate-600",
};

function QuizNavigator({ legend, questions, timer, totalQuestions, submitHref = "#results" }) {
  return (
    <aside className="fixed right-0 top-16 hidden h-[calc(100vh-64px)] w-[30%] flex-col border-l border-slate-100 bg-slate-50 p-6 xl:flex">
      <div className="mb-6">
        <h3 className="mb-1 font-headline text-lg font-bold text-slate-900">Question Navigator</h3>
        <p className="text-sm text-slate-500">{totalQuestions} Questions total</p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3">
        {legend.map((item) => (
          <div key={item.label} className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-2 shadow-sm">
            <span className={cn("material-symbols-outlined", item.className, item.filled && "icon-filled")}>
              {item.icon}
            </span>
            <span className="text-xs font-semibold text-slate-600">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="custom-scrollbar flex-grow overflow-y-auto pr-2">
        <div className="grid grid-cols-5 gap-3">
          {questions.map((item) => (
            <button
              key={item.number}
              className={cn(
                "aspect-square rounded-full flex items-center justify-center text-sm font-bold",
                stateClasses[item.state],
              )}
            >
              {item.number}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 border-t border-slate-200 pt-8">
        <a className="flex w-full items-center justify-center gap-3 rounded-xl bg-error py-4 font-headline text-lg font-bold text-on-error shadow-xl shadow-error/10 transition-all hover:brightness-95" href={submitHref}>
          <span className="material-symbols-outlined">task_alt</span>
          Submit Test
        </a>
        <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          Exam Ends in {timer}
        </p>
      </div>
    </aside>
  );
}

export default QuizNavigator;
