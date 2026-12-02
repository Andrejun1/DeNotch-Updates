import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.URL ?? process.env.DEPLOY_PRIME_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'DeNotch — Your Windows, Reimagined.',
    template: '%s — DeNotch',
  },
  description: 'A smarter notch experience for your Windows desktop.',
  icons: {
    icon: '/denotch.png',
    shortcut: '/denotch.png',
    apple: '/denotch.png',
  },
  openGraph: {
    title: 'DeNotch — Your Windows, Reimagined.',
    description: 'Music, productivity, and useful information right where you need them.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DeNotch — Your Windows, Reimagined.',
    description: 'A smarter notch experience for your Windows desktop.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
