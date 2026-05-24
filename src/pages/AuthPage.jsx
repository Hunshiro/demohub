import AuthBrandPanel from "../components/auth/AuthBrandPanel";
import AuthCard from "../components/auth/AuthCard";

function AuthPage() {
  return (
    <div className="h-screen overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_42%,#eff6ff_100%)] p-3 sm:p-4 lg:p-5">
      <div className="mx-auto flex h-full w-full max-w-7xl overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/45 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        <AuthBrandPanel />

        <section className="relative flex h-full w-full items-center justify-center overflow-hidden px-4 py-6 sm:px-6 lg:w-3/5 lg:px-10 xl:px-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(147,197,253,0.1),_transparent_24%)]" />
          <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-sm ring-1 ring-slate-100 lg:hidden">
            PrepMagnet
          </div>
          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <AuthCard />
          </div>
        </section>
      </div>
    </div>
  );
}

export default AuthPage;
