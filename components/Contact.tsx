import FadeIn from './FadeIn';
import { Mail, Github, Linkedin } from 'lucide-react';

const links = [
  {
    label: 'Email',
    href: 'mailto:qin.zeh@northeastern.edu',
    display: 'qin.zeh@northeastern.edu',
    Icon: Mail,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/ZehanQin',
    display: 'github.com/ZehanQin',
    Icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/zehan-qin-jackie',
    display: 'zehan-qin-jackie',
    Icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-28 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <FadeIn>
          <h2
            id="contact-heading"
            className="text-xs font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-4"
          >
            Contact
          </h2>
          <p className="text-3xl sm:text-4xl font-bold text-[var(--fg)] mb-4 tracking-tight">
            Let's connect.
          </p>
          <p className="text-base text-[var(--fg-muted)] mb-12 max-w-sm mx-auto leading-relaxed">
            Open to research collaboration, internship opportunities, and interesting
            conversations about economics and data.
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
            {links.map(({ label, href, display, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="inline-flex items-center gap-2.5 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] px-4 py-2.5 rounded-lg border border-[var(--border)] hover:border-[var(--accent)]/50 bg-[var(--bg-secondary)] transition-colors duration-200"
              >
                <Icon size={15} aria-hidden="true" />
                {display}
              </a>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mt-20 text-xs text-[var(--fg-muted)]">
            Zehan Qin · Boston, MA · {new Date().getFullYear()}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
