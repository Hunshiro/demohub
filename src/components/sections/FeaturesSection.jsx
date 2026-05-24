import SectionHeading from "../ui/SectionHeading";
import { features } from "../../data/landingPageData";

function FeaturesSection() {
  return (
    <section id="features" className="overflow-hidden bg-surface-container-low py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-16 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="The Lab Experience"
            description="We've reimagined learning as a high-precision digital lab. No distractions, just tactical progress."
          />

          <div className="flex gap-4">
            <button className="flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant text-on-surface-variant transition-colors hover:bg-white">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-card rounded-xl p-1 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex h-full flex-col p-8">
                <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-full ${feature.background}`}>
                  <span className={`material-symbols-outlined text-3xl ${feature.color}`}>
                    {feature.icon}
                  </span>
                </div>
                <h3 className="mb-4 font-headline text-2xl font-bold">{feature.title}</h3>
                <p className="leading-relaxed text-on-surface-variant">{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
