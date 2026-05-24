function MockTestsFooter() {
  return (
    <footer className="border-t border-outline-variant/10 bg-white xl:ml-72">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 px-6 py-16 md:flex-row md:px-10">
        <div className="flex max-w-sm flex-col gap-6">
          <span className="font-headline text-xl font-black uppercase tracking-tighter text-on-surface">
            PrepMagnet
          </span>
          <p className="text-sm leading-relaxed text-on-surface-variant">
            Tactical Cosmic Education. Empowering students to conquer competitive landscapes through high-fidelity simulation and deep analytics.
          </p>
          <div className="flex gap-4">
            <a className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-primary transition-all hover:bg-primary hover:text-white" href="#">
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-primary transition-all hover:bg-primary hover:text-white" href="#">
              <span className="material-symbols-outlined text-lg">share</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-16">
          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface">Legal</h4>
            <div className="flex flex-col gap-3">
              <a className="text-xs font-bold uppercase tracking-widest text-outline transition-colors hover:text-primary" href="#">Privacy Policy</a>
              <a className="text-xs font-bold uppercase tracking-widest text-outline transition-colors hover:text-primary" href="#">Terms of Service</a>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface">Support</h4>
            <div className="flex flex-col gap-3">
              <a className="text-xs font-bold uppercase tracking-widest text-outline transition-colors hover:text-primary" href="#">Help Center</a>
              <a className="text-xs font-bold uppercase tracking-widest text-outline transition-colors hover:text-primary" href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-outline-variant/10 px-6 py-8 md:px-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline">
          � 2024 PrepMagnet. Tactical Cosmic Education.
        </p>
        <div className="flex gap-2">
          <span className="h-8 w-8 rounded-full border border-outline-variant/10 bg-surface-container" />
          <span className="h-8 w-8 rounded-full border border-outline-variant/10 bg-surface-container" />
        </div>
      </div>
    </footer>
  );
}

export default MockTestsFooter;
