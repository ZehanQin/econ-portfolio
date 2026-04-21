import FadeIn from './FadeIn';

const skillCategories = [
  {
    category: 'Languages & Tools',
    items: ['Python', 'R', 'SQL', 'Git'],
  },
  {
    category: 'Data & ML',
    items: ['pandas', 'scikit-learn', 'Plotly', 'NLTK', 'EconML'],
  },
  {
    category: 'Econometrics',
    items: ['OLS', 'Time Series', 'Causal Inference', 'DML'],
  },
  {
    category: 'Other',
    items: ['Tableau', 'Excel', 'Visio', 'SAP (FI module)'],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2
            id="skills-heading"
            className="text-xs font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-12"
          >
            Skills
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, i) => (
            <FadeIn key={cat.category} delay={i * 70}>
              <div>
                <h3 className="text-xs font-semibold tracking-wider uppercase text-[var(--accent)] mb-4">
                  {cat.category}
                </h3>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--fg)]">
                      <span
                        className="w-1 h-1 rounded-full bg-[var(--border)] flex-shrink-0"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
