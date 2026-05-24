import QuizNavigator from "../components/dashboard/QuizNavigator";
import { navigatorLegend, navigatorQuestions, quizQuestion } from "../data/quizData";
import { cn } from "../utils/cn";

function QuizPage() {
  return (
    <div className="overflow-hidden bg-surface text-on-surface antialiased">
      <header className="fixed top-0 z-50 flex w-full items-center justify-between bg-white/70 px-6 py-3 shadow-sm shadow-blue-500/5 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <span className="font-headline text-2xl font-bold tracking-tight text-blue-600">
            PrepMagnet
          </span>
          <div className="h-6 w-px bg-outline-variant/30" />
          <h1 className="font-headline font-bold tracking-tight text-on-surface">
            {quizQuestion.title}
          </h1>
        </div>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-outline-variant/20 bg-surface-container px-6 py-1.5 shadow-inner lg:flex">
          <span className="material-symbols-outlined text-on-surface-variant">timer</span>
          <span className="font-headline text-xl font-bold tracking-widest text-on-surface">
            {quizQuestion.timer}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a className="rounded-full bg-error px-6 py-2 text-sm font-bold uppercase tracking-wider text-on-error transition-transform duration-200 active:scale-95" href="#results">
            Submit
          </a>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed">
            <span className="material-symbols-outlined">account_circle</span>
          </div>
        </div>
      </header>

      <main className="flex h-screen pt-16">
        <section className="custom-scrollbar h-full w-full overflow-y-auto bg-surface-container-low p-6 md:p-8 xl:w-[70%] xl:p-12">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="mb-1 block text-sm font-semibold uppercase tracking-widest text-primary">
                  {quizQuestion.exam}
                </span>
                <h2 className="font-headline text-3xl font-bold text-on-surface md:text-4xl">
                  Question {quizQuestion.questionNumber} of {quizQuestion.totalQuestions}
                </h2>
              </div>
              <div className="flex gap-4">
                <div className="rounded-lg border border-outline-variant/10 bg-surface-container-lowest px-4 py-2">
                  <span className="block text-xs font-medium text-on-surface-variant">Correct</span>
                  <span className="font-bold text-green-600">{quizQuestion.marksCorrect}</span>
                </div>
                <div className="rounded-lg border border-outline-variant/10 bg-surface-container-lowest px-4 py-2">
                  <span className="block text-xs font-medium text-on-surface-variant">Incorrect</span>
                  <span className="font-bold text-error">{quizQuestion.marksIncorrect}</span>
                </div>
              </div>
            </div>

            <div className="mb-8 rounded-xl border border-outline-variant/5 bg-surface-container-lowest p-8 shadow-sm md:p-10">
              <p className="mb-8 text-lg leading-relaxed text-on-surface md:text-xl">
                {quizQuestion.prompt}
              </p>

              <div className="group relative flex h-64 w-full items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-outline-variant/30 bg-surface-container">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
                <div className="z-10 text-center">
                  <span className="material-symbols-outlined mb-2 text-4xl text-on-surface-variant">
                    query_stats
                  </span>
                  <p className="text-sm font-medium text-on-surface-variant">
                    Statistical Model Visualization
                  </p>
                </div>
                <img
                  alt="Statistical model visualization"
                  className="absolute inset-0 h-full w-full object-cover opacity-10 grayscale"
                  src={quizQuestion.visualImage}
                />
              </div>
            </div>

            <div className="mb-12 grid grid-cols-1 gap-4">
              {quizQuestion.options.map((option) => (
                <button
                  key={option.id}
                  className={cn(
                    "group flex items-center rounded-lg border-2 p-5 text-left transition-all duration-200",
                    option.selected
                      ? "border-primary bg-primary/5"
                      : "border-outline-variant/20 bg-surface-container-lowest hover:border-primary/30 hover:bg-surface-container",
                  )}
                >
                  <div
                    className={cn(
                      "mr-6 flex h-10 w-10 items-center justify-center rounded-full border-2 font-bold",
                      option.selected
                        ? "border-primary bg-primary text-white"
                        : "border-outline-variant/40 group-hover:border-primary/60",
                    )}
                  >
                    {option.id}
                  </div>
                  <span className="text-lg font-medium text-on-surface">{option.text}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-outline-variant/20 pt-8 lg:flex-row lg:items-center">
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full border-2 border-outline-variant/30 px-8 py-3 font-bold text-on-surface-variant transition-colors hover:bg-surface-container">
                  Clear Response
                </button>
                <button className="flex items-center gap-2 rounded-full border-2 border-tertiary px-8 py-3 font-bold text-tertiary transition-colors hover:bg-tertiary/5">
                  <span className="material-symbols-outlined text-xl">bookmark</span>
                  Mark for Review
                </button>
              </div>
              <button className="rounded-full bg-gradient-to-r from-primary to-primary-container px-12 py-3 text-lg font-bold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-95">
                Save &amp; Next
              </button>
            </div>
          </div>
        </section>

        <QuizNavigator
          legend={navigatorLegend}
          questions={navigatorQuestions}
          timer={quizQuestion.timer}
          totalQuestions={quizQuestion.totalQuestions}
          submitHref="#results"
        />
      </main>

      <div className="pointer-events-none fixed -bottom-48 -left-48 z-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none fixed -right-48 -top-48 z-0 h-[400px] w-[400px] rounded-full bg-secondary/5 blur-[100px]" />
    </div>
  );
}

export default QuizPage;
