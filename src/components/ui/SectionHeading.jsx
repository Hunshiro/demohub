function SectionHeading({ title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <h2 className="mb-6 font-headline text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-lg leading-relaxed text-on-surface-variant">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
