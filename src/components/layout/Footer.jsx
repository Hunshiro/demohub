import FooterColumn from "../ui/FooterColumn";
import { footerColumns } from "../../data/landingPageData";

function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-4 md:px-8">
        <div className="space-y-6">
          <div className="font-headline text-xl font-bold text-slate-900">
            PrepMagnet
          </div>
          <p className="text-sm leading-relaxed text-slate-500">
            Tactical Precision in Learning. The world&apos;s first ethereal
            test-prep environment.
          </p>
          <div className="flex gap-4">
            <a
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 transition-all hover:bg-primary hover:text-white"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">public</span>
            </a>
            <a
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 transition-all hover:bg-primary hover:text-white"
              href="#"
            >
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
          </div>
        </div>

        {footerColumns.map((column) => (
          <FooterColumn key={column.title} {...column} />
        ))}
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-slate-100 px-6 py-8 text-center md:flex-row md:px-8 md:text-left">
        <p className="text-sm leading-relaxed text-slate-500">
          © 2024 PrepMagnet. Tactical Precision in Learning.
        </p>
        <div className="flex gap-8">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            System Status: Optimal
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
