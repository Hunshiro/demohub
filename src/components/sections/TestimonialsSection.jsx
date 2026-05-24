import { testimonials } from "../../data/landingPageData";

function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
      <h2 className="mb-16 text-center font-headline text-4xl font-bold md:mb-20">
        Voices from the Elite
      </h2>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        {testimonials.map((item) => (
          <div key={item.name} className="relative pt-12">
            <div className={`absolute left-0 top-0 opacity-20 ${item.color}`}>
              <span className="material-symbols-outlined text-6xl">format_quote</span>
            </div>
            <div className="space-y-6">
              <p className="text-lg italic leading-relaxed text-on-surface-variant">
                {item.quote}
              </p>
              <div className="flex items-center gap-4">
                <img
                  className="h-12 w-12 rounded-full object-cover"
                  alt={item.name}
                  src={item.image}
                />
                <div>
                  <p className="font-headline font-bold">{item.name}</p>
                  <p className={`text-xs font-bold uppercase tracking-widest ${item.color}`}>
                    {item.label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;
