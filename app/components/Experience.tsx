const roles = [
  {
    company: "Cognizant, Mumbai",
    period: "Sep 2016 - July 2020",
    title: "Experience Designer",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales",
  },
  {
    company: "Sugee Pvt limited, Mumbai",
    period: "Sep 2020 - July 2023",
    title: "UI/UX Designer",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales",
  },
  {
    company: "Cinetstox, Mumbai",
    period: "Sep 2023",
    title: "Lead UX Designer",
    description: "",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden border-l border-[#354b61] bg-[linear-gradient(110deg,#11120f_0%,#10110f_53%,#26320d_100%)] px-5 py-8 text-white sm:px-8 md:min-h-[398px] md:px-10 md:py-8"
    >
      <div className="relative mx-auto max-w-5xl">
        <h2
          id="experience-heading"
          className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl"
        >
          My <span className="text-lime">Work Experience</span>
        </h2>

        <div className="relative mt-8 md:mt-7">
          <div
            aria-hidden="true"
            className="absolute bottom-7 left-[13px] top-7 border-l-2 border-dotted border-white/70 md:left-1/2 md:-translate-x-1/2"
          />
          <div className="space-y-7 md:space-y-0">
            {roles.map((role, index) => (
              <article
                key={role.company}
                className="relative grid min-h-[96px] grid-cols-[28px_minmax(0,1fr)] gap-x-4 md:min-h-[88px] md:grid-cols-[1fr_48px_1fr] md:gap-x-7"
              >
                <div
                  aria-hidden="true"
                  className={`z-10 mt-1 h-5 w-5 rounded-full border-[3px] border-white ${index === 1 ? "bg-[#243348]" : "bg-lime"} md:col-start-2 md:justify-self-center`}
                />
                <div className="md:col-start-1 md:row-start-1 md:pr-2">
                  <h3 className="font-display text-lg font-bold leading-tight sm:text-xl">
                    {role.company}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 sm:text-base">{role.period}</p>
                </div>
                <div className="col-start-2 row-start-2 pb-1 md:col-start-3 md:row-start-1 md:pl-2">
                  <h3 className="font-display text-lg font-bold leading-tight sm:text-xl">
                    {role.title}
                  </h3>
                  {role.description && (
                    <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-300 sm:text-base">
                      {role.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
