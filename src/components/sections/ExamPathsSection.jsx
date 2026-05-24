import SectionHeading from "../ui/SectionHeading";
import { examPaths } from "../../data/landingPageData";

function ExamPathsSection() {
  return (
    <section id="exams" className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
      <div className="mb-16 md:mb-20">
        <SectionHeading
          centered
          title="Tactical Pathways"
          description="Specialized tracks optimized for high-stakes examinations."
        />
      </div>

      <div className="grid h-auto grid-cols-1 gap-6 md:h-[600px] md:grid-cols-12">
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container-low p-8 md:col-span-6 md:p-10">
          <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-110" />
          <div>
            <span className="material-symbols-outlined icon-filled mb-6 text-5xl text-primary">
              terminal
            </span>
            <h3 className="mb-4 font-headline text-3xl font-bold">
              Engineering Core
            </h3>
            <p className="mb-8 max-w-xl leading-relaxed text-on-surface-variant">
              Master advanced mathematics, physics, and computational logic
              with our precision-engineered modules.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex -space-x-3">
              <img
                className="h-10 w-10 rounded-full border-2 border-white object-cover"
                alt="Male student portrait"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWCPkBA24Rok2g02T-ahE1JNghKtASoOnH4PIxBrTlqZgG8FGVQpzrKGXrMn-HXRJD4cfgptVsNAhHjjy1l2gNm1hulGhqxTuwyXgX59j9kVMGKeq87lHYyIU_Pmr5N9rBT2q3rU1P2HpqPldmXoybiXumL6JZ_AHq8KknrvQ_61nwmITeygW48oeQDQ1WahnWZzzEdaNiWkt4tC5ISR5tTzrXTzz18B0cmEc3BsqAelt5qeLYQ8MpCCAU8UWD8ubokEdWynW5F9s"
              />
              <img
                className="h-10 w-10 rounded-full border-2 border-white object-cover"
                alt="Female student portrait"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtFTcRKk29H-qmbAR2YupaPnGzxB3DkK6g9lU4eHfm9GhznZl6DmjG2vR3l8KysdYD8k97E8Vadu-HxXnLqrUUM6d3hbgcDR-mL-no4ISOwO4ju1YUZ_pXZYx64h7KZ8rioGxbMmnXOqNfiF4GXk9MLznUYnsLdN-QpiU289i4PZ3Nan7QnDq3aRPSjcJeU-liEsF19ifTnchCRnyEh0mHTIWLZREHD8E0GoQcLWszqN3e806za4XGbi-GAiHHWdfQyHTPioFDWPY"
              />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-[10px] font-bold text-on-primary-container">
                +12k
              </div>
            </div>
            <span className="text-sm font-bold text-primary">Joining the ranks</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:col-span-6 sm:grid-cols-2">
          {examPaths.map((path) => (
            <div
              key={path.title}
              className="glass-card rounded-xl border border-outline-variant/10 p-8 shadow-sm transition-all hover:bg-white"
            >
              <span className={`material-symbols-outlined mb-4 text-4xl ${path.color}`}>
                {path.icon}
              </span>
              <h4 className="mb-2 font-headline text-xl font-bold">{path.title}</h4>
              <p className="mb-6 text-sm text-on-surface-variant">{path.body}</p>
              <a className="group inline-flex items-center gap-2 text-sm font-bold text-primary" href="#">
                View Path
                <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
            </div>
          ))}

          <div className="relative flex items-center justify-between overflow-hidden rounded-xl bg-slate-900 p-8 text-white sm:col-span-2">
            <div className="z-10 max-w-sm">
              <h4 className="mb-2 font-headline text-2xl font-bold">Custom Bootcamps</h4>
              <p className="text-sm text-slate-400">
                Need a tailored curriculum? Build your own stack.
              </p>
            </div>
            <button className="z-10 rounded-lg bg-primary px-6 py-3 font-bold transition-transform hover:scale-105">
              Get Started
            </button>
            <div className="absolute right-[-10%] top-[-50%] h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExamPathsSection;
