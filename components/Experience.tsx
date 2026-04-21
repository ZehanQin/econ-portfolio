import FadeIn from './FadeIn';

const experiences = [
  {
    title: 'SAP Consulting Intern',
    org: 'TopSun SAP Consulting Team at Lemtech',
    location: 'Malaysia',
    period: 'May – June 2025',
    bullets: [
      'Pre-implementation phase of ERP deployment, FI module.',
      'Cross-module collaboration across FI, CO, and SD workstreams.',
    ],
  },
  {
    title: 'International Economics Research',
    org: 'Independent Research',
    location: '',
    period: 'Mar – May 2025',
    bullets: [
      'Comparative analysis of Singapore and Netherlands financial crisis resilience.',
      'Focused on fiscal transparency mechanisms and intra-industry trade dynamics.',
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-28 px-6 bg-[var(--bg-secondary)]"
    >
      <div className="max-w-2xl mx-auto">
        <FadeIn>
          <h2
            id="experience-heading"
            className="text-xs font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-12"
          >
            Experience
          </h2>
        </FadeIn>

        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-0 top-2 bottom-2 w-px bg-[var(--border)]"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.title} delay={i * 110}>
                <div className="pl-8 relative">
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[3px] top-[7px] w-[7px] h-[7px] rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-secondary)]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                    <h3 className="text-base font-semibold text-[var(--fg)]">{exp.title}</h3>
                    <span className="text-sm text-[var(--fg-muted)]">
                      — {exp.org}
                      {exp.location && `, ${exp.location}`}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[var(--accent)] tracking-wide mb-3">
                    {exp.period}
                  </p>

                  <ul className="space-y-2">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[var(--fg-muted)]"
                      >
                        <span
                          className="mt-[7px] w-1 h-1 rounded-full bg-[var(--border)] flex-shrink-0"
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
