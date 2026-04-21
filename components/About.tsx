import FadeIn from './FadeIn';

const stats = [
  { value: '3.6', label: 'GPA' },
  { value: '3×', label: "Dean's List" },
  { value: 'May 2027', label: 'Expected Graduation' },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-28 px-6">
      <div className="max-w-2xl mx-auto">
        <FadeIn>
          <h2
            id="about-heading"
            className="text-xs font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-12"
          >
            About
          </h2>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={80}>
          <div className="grid grid-cols-3 gap-px mb-12 rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--border)]">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[var(--bg-secondary)] px-4 py-6 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--fg)] mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[var(--fg-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Bio paragraphs */}
        <FadeIn delay={160}>
          <p className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed mb-5">
            I'm Zehan (Jackie) Qin, an undergraduate economics student at Northeastern University
            with a 3.6 GPA and a three-time Dean's List honoree. My focus sits at the intersection
            of applied econometrics and machine learning — using data to surface causal
            relationships in financial and economic systems.
          </p>
        </FadeIn>

        <FadeIn delay={220}>
          <p className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed mb-5">
            My research interests include time-series forecasting, NLP on financial text
            (particularly FOMC communications and earnings calls), and causal inference via
            Double/Debiased Machine Learning. I've applied these methods across housing markets,
            monetary policy language, and crisis-period trade data.
          </p>
        </FadeIn>

        <FadeIn delay={280}>
          <p className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed">
            Outside of research, I've contributed to an SAP ERP deployment in Malaysia, working
            on the Financial Intelligence (FI) module with cross-module coordination across FI,
            CO, and SD. I'm fluent in Mandarin and English.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
