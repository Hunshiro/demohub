import { dashboardTopLinks } from "../../data/dashboardData";

function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between bg-white/70 px-6 backdrop-blur-xl shadow-sm xl:left-72 xl:px-8">
      <div className="flex max-w-xl flex-1 items-center">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
            search
          </span>
          <input
            className="w-full rounded-full border-none bg-surface-container-low py-2.5 pl-12 pr-4 text-sm transition-all focus:bg-white focus:ring-2 focus:ring-primary/20"
            placeholder="Search resources, topics, or tests..."
            type="text"
          />
        </div>
      </div>

      <div className="ml-6 flex items-center gap-6 md:gap-8">
        <nav className="hidden items-center gap-8 font-label text-sm font-semibold md:flex">
          {dashboardTopLinks.map((link) => (
            <a key={link} className="text-slate-600 transition-colors hover:text-primary" href="#">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="rounded-full p-2 text-on-surface-variant transition-all hover:bg-surface-container">
            <span className="material-symbols-outlined icon-filled">local_fire_department</span>
          </button>
          <button className="relative rounded-full p-2 text-on-surface-variant transition-all hover:bg-surface-container">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-primary" />
          </button>
          <div className="ml-2 h-10 w-10 overflow-hidden rounded-full border-2 border-surface-container-high">
            <img
              className="h-full w-full object-cover"
              alt="User avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_RMTWGTWAJ8FNTATuGFiwy3goGXch43xjt8BjWggyBTeIFQ6Uyqh_PrjXBX7O1PTcjzVl_TcEvhr0rai3cPVnssPBRFiZcJVcBYSHGMfM8YpiMi7V5071xVOtjgmv5s-J-KscYmwWGvvEyWmvYFgI36dJ90CPz1YBlwS3P_gipaL2IL4Esdvy1y1PaFyXn31a1Otm2Cvge2H5HBO57ruxUofNLgT4L3PkC6IqcddEA7OxcfkK4nGvgKaZXP71DjV3Ws1libLCSNE"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardTopbar;
