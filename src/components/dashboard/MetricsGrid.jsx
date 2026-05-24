import { metricCards } from "../../data/dashboardData";
import { cn } from "../../utils/cn";

function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metricCards.map((metric) => (
        <div key={metric.label} className="space-y-2 rounded-lg bg-white p-6 tactical-border transition-all duration-300 hover:shadow-lg">
          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">
            {metric.label}
          </span>
          <div className={cn("font-headline text-3xl font-bold", metric.accentClass)}>
            {metric.label === "Avg Time" ? <><span>42</span><span className="text-sm">s</span></> : metric.value}
          </div>
          {metric.footerType === "bar" ? (
            <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container">
              <div className="h-full w-[94%] bg-primary" />
            </div>
          ) : null}
          {metric.footerType === "trend" ? (
            <div className={cn("flex items-center gap-1 text-xs font-bold", metric.footerClass)}>
              <span className={cn("material-symbols-outlined text-sm", metric.filledIcon && "icon-filled")}>
                {metric.footerIcon}
              </span>
              {metric.footerValue}
            </div>
          ) : null}
          {metric.footerType === "text" ? (
            <div className="text-xs text-on-surface-variant opacity-60">{metric.footerValue}</div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default MetricsGrid;
