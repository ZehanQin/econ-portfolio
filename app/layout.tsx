import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Zehan Qin — Economics & Data Analytics',
  description:
    'Undergraduate economics student at Northeastern University specializing in applied econometrics and machine learning for economic analysis.',
  openGraph: {
    title: 'Zehan Qin — Economics & Data Analytics',
    description:
      'Undergraduate economist specializing in causal inference, NLP on financial text, and applied ML.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
