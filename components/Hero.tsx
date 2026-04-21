export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="min-h-screen flex flex-col items-center justify-center px-6 pt-14"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Avatar */}
        <div
          className="mx-auto mb-8 opacity-0 animate-fadeup"
          style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}
        >
          <div
            className="w-[120px] h-[120px] rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center mx-auto overflow-hidden"
            role="img"
            aria-label="Zehan Qin avatar placeholder"
          >
            <span className="text-2xl font-semibold text-[var(--fg-muted)] select-none">ZQ</span>
          </div>
        </div>

        {/* Name */}
        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--fg)] mb-4 opacity-0 animate-fadeup"
          style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}
        >
          Zehan Qin
        </h1>

        {/* Tagline */}
        <p
          className="text-base sm:text-lg font-medium text-[var(--accent)] mb-6 tracking-wide opacity-0 animate-fadeup"
          style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
        >
          Economics · Data Analytics · Applied Econometrics
        </p>

        {/* Bio */}
        <p
          className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed max-w-xl mx-auto mb-14 opacity-0 animate-fadeup"
          style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
        >
          Undergraduate researcher at Northeastern University, blending econometrics with machine
          learning to analyze financial text, causal relationships, and economic systems. Fluent
          in Python, R, and Mandarin.
        </p>

        {/* Scroll indicator */}
        <div
          className="flex flex-col items-center gap-2 text-[var(--fg-muted)] text-sm opacity-0 animate-fadeup"
          style={{ animationDelay: '550ms', animationFillMode: 'forwards' }}
          aria-hidden="true"
        >
          <span>Scroll to explore</span>
          <svg
            className="w-4 h-4 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
