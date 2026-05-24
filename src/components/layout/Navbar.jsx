import { navigationLinks } from "../../data/landingPageData";
import { cn } from "../../utils/cn";

function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-white/70 backdrop-blur-xl shadow-nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        <a className="font-headline text-2xl font-bold tracking-tighter text-slate-900" href="#landing">
          PrepMagnet
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              className={cn(
                "py-1 font-headline text-sm tracking-tight transition-colors",
                link.isActive
                  ? "border-b-2 border-blue-600 font-semibold text-blue-600"
                  : "font-medium text-slate-600 hover:text-blue-500",
              )}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a className="hidden font-medium text-slate-600 transition-opacity duration-300 hover:opacity-80 md:block" href="#auth">
            Sign In
          </a>
          <a className="rounded-full bg-primary px-6 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:opacity-80 active:scale-95" href="#auth">
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
