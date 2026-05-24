import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import DashboardHero from "../components/dashboard/DashboardHero";
import MetricsGrid from "../components/dashboard/MetricsGrid";
import OngoingTests from "../components/dashboard/OngoingTests";
import RecommendedMocks from "../components/dashboard/RecommendedMocks";
import AiCoachCard from "../components/dashboard/AiCoachCard";
import StudyCircleCard from "../components/dashboard/StudyCircleCard";

function DashboardPage() {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface">
      <DashboardSidebar currentRoute="dashboard" />

      <div className="xl:ml-72">
        <DashboardTopbar />

        <main className="min-h-screen px-6 pb-12 pt-8 md:px-8 xl:px-10">
          <DashboardHero />

          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 space-y-8 lg:col-span-8">
              <MetricsGrid />
              <OngoingTests />
              <RecommendedMocks />
            </div>

            <div className="col-span-12 space-y-8 lg:col-span-4">
              <AiCoachCard />
              <StudyCircleCard />
            </div>
          </div>
        </main>
      </div>

      <div className="fixed bottom-10 right-10 z-50">
        <button className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/40 transition-all hover:scale-110 active:scale-95">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
}

export default DashboardPage;
