import FadeIn from './FadeIn';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Random Forest vs. OLS on California Housing',
    description:
      'Compared Decision Tree, Ridge Regression, and Random Forest on 20,640 California housing observations. Random Forest achieved R² = 0.83, outperforming Ridge by 24 points. Extracted and interpreted feature importance to identify key price drivers.',
    tech: ['Python', 'scikit-learn', 'pandas', 'matplotlib'],
    github:
      'https://github.com/ZehanQin/ECON5200-Applied-Data-Analytics-in-Econ/tree/main/Lab%2019',
  },
  {
    title: 'FedSpeak Sentiment — NLP on FOMC Minutes',
    description:
      'Built a TF-IDF classification pipeline analyzing Federal Reserve meeting minutes. Classified hawkish vs. dovish language with logistic regression and visualized sentiment trajectories with interactive Plotly widgets.',
    tech: ['Python', 'scikit-learn', 'NLTK', 'Plotly'],
    github:
      'https://github.com/ZehanQin/ECON5200-Applied-Data-Analytics-in-Econ/tree/main/lab%2023',
  },
  {
    title: 'Double Machine Learning for Causal Inference',
    description:
      'Implemented Double/Debiased Machine Learning (DML) to estimate treatment effects while controlling for high-dimensional confounders. Applied cross-fitting with Random Forest nuisance models to produce unbiased estimates of causal parameters.',
    tech: ['Python', 'EconML', 'scikit-learn', 'statsmodels'],
    github:
      'https://github.com/ZehanQin/ECON5200-Applied-Data-Analytics-in-Econ/tree/main/lab%2024',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-28 px-6 bg-[var(--bg-secondary)]"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2
            id="projects-heading"
            className="text-xs font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-12"
          >
            Projects
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 90}>
              <article className="h-full flex flex-col p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)]/50 transition-colors duration-200">
                <h3 className="text-sm font-semibold text-[var(--fg)] mb-3 leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed flex-1 mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--fg-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                >
                  View on GitHub
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
