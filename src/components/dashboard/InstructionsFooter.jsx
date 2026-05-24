function InstructionsFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between px-12 py-8 opacity-60 md:flex-row">
      <p className="text-xs uppercase tracking-wide text-slate-400">
        © 2024 PrepMagnet. All rights reserved.
      </p>
      <div className="mt-4 flex gap-8 md:mt-0">
        <a className="text-xs uppercase tracking-wide text-slate-400 transition-colors hover:text-blue-500" href="#">
          Support
        </a>
        <a className="text-xs uppercase tracking-wide text-slate-400 transition-colors hover:text-blue-500" href="#">
          Privacy Policy
        </a>
        <a className="text-xs uppercase tracking-wide text-slate-400 transition-colors hover:text-blue-500" href="#">
          Terms of Service
        </a>
      </div>
    </footer>
  );
}

export default InstructionsFooter;
