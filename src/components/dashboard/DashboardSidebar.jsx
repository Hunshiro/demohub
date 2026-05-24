import { dashboardNavItems } from "../../data/dashboardData";
import { cn } from "../../utils/cn";

function DashboardSidebar({ currentRoute }) {
  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-screen w-72 flex-col border-r-0 bg-[#F7F9FB] p-6 xl:flex">
      <div className="mb-10 px-4">
        <a className="font-headline text-2xl font-bold tracking-tighter text-[#0056C6]" href="#landing">
          PrepMagnet
        </a>
        <p className="mt-1 font-headline text-xs uppercase tracking-widest opacity-50">
          The Ethereal Lab
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {dashboardNavItems.map((item) => {
          const isActive = item.route === currentRoute;

          return (
            <a
              key={item.label}
              className={cn(
                "flex items-center gap-3 px-4 py-3 font-headline text-sm font-medium tracking-tight transition-all duration-300",
                isActive
                  ? "rounded-full bg-white text-[#0056C6] shadow-[0_20px_40px_rgba(0,86,198,0.08)]"
                  : "text-slate-500 hover:bg-white/50 hover:text-[#0056C6]",
              )}
              href={item.href}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-2 border-t border-outline-variant/10 pt-6">
        <button className="mb-4 rounded-full bg-gradient-to-r from-primary to-primary-container py-4 font-headline text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02]">
          Start Practice
        </button>
        <a className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-primary" href="#">
          <span className="material-symbols-outlined text-lg">settings</span>
          <span>Settings</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-primary" href="#">
          <span className="material-symbols-outlined text-lg">help</span>
          <span>Help</span>
        </a>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
