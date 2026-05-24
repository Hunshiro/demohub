function ResultsFooter() {
  return (
    <footer className="mt-20 bg-slate-50 surface-container-low">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between px-8 py-12 md:flex-row">
        <div className="mb-6 font-headline text-lg font-bold text-slate-900 md:mb-0">
          PrepMagnet
        </div>
        <div className="mb-6 flex space-x-8 text-sm tracking-wide md:mb-0">
          <a className="text-slate-500 transition-all duration-200 hover:text-blue-500 hover:underline decoration-blue-500 underline-offset-4" href="#">
            Privacy Policy
          </a>
          <a className="text-slate-500 transition-all duration-200 hover:text-blue-500 hover:underline decoration-blue-500 underline-offset-4" href="#">
            Terms of Service
          </a>
          <a className="text-slate-500 transition-all duration-200 hover:text-blue-500 hover:underline decoration-blue-500 underline-offset-4" href="#">
            Support
          </a>
          <a className="text-slate-500 transition-all duration-200 hover:text-blue-500 hover:underline decoration-blue-500 underline-offset-4" href="#">
            Feedback
          </a>
        </div>
        <p className="text-sm text-slate-500">© 2024 PrepMagnet. Tactical Cosmic Editorial.</p>
      </div>
    </footer>
  );
}

export default ResultsFooter;
