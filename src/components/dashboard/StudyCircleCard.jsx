import { studyCircle } from "../../data/dashboardData";
import { cn } from "../../utils/cn";

function StudyCircleCard() {
  return (
    <section className="space-y-6 rounded-xl bg-white p-8 tactical-border">
      <h3 className="font-headline text-lg font-bold">Study Circle</h3>
      <div className="space-y-4">
        {studyCircle.map((person) => (
          <div key={person.name} className={cn("group flex items-center justify-between", person.faded && "opacity-70")}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-200 transition-all group-hover:ring-2 ring-primary">
                <img className="h-full w-full object-cover" alt={person.name} src={person.image} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold">{person.name}</span>
                <span className={cn("text-[10px] font-bold uppercase", person.statusClass)}>{person.status}</span>
              </div>
            </div>
            <span className="text-xs font-bold text-on-surface-variant">{person.xp}</span>
          </div>
        ))}
      </div>
      <button className="w-full rounded-full bg-surface-container-low py-3 text-[10px] font-bold uppercase tracking-widest transition-all hover:bg-surface-container">
        Invite Friends
      </button>
    </section>
  );
}

export default StudyCircleCard;
