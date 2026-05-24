import { recommendedMocks } from "../../data/dashboardData";

function RecommendedMocks() {
  return (
    <section>
      <h3 className="mb-6 font-headline text-2xl font-bold">Recommended for You</h3>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {recommendedMocks.map((mock) => (
          <article key={mock.title} className="flex overflow-hidden rounded-lg bg-white tactical-border transition-all duration-500 hover:shadow-xl">
            <div className="relative w-1/3">
              <img className="h-full w-full object-cover" alt={mock.title} src={mock.image} />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white" />
            </div>
            <div className="w-2/3 space-y-4 p-6">
              <div className="flex items-start justify-between gap-4">
                <h4 className="text-lg font-bold leading-tight">{mock.title}</h4>
                <span className={`rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase ${mock.difficultyClass}`}>
                  {mock.difficulty}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {mock.tags.map((tag) => (
                  <span key={tag} className="rounded bg-surface-container px-2 py-1 text-[10px] font-bold uppercase text-on-surface-variant">
                    {tag}
                  </span>
                ))}
              </div>
              <button className="w-full rounded-full border border-primary py-3 text-xs font-bold uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-white">
                Attempt Now
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RecommendedMocks;
