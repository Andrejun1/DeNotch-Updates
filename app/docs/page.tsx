import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen, ChevronRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/site-shell';

export const metadata = { title: 'Documentation' };

const guides = [
  ['01', 'Installation', 'Get DeNotch installed from the official Windows release.'],
  ['02', 'First-time setup', 'A short orientation for the first time you open DeNotch.'],
  ['03', 'Music controls', 'Learn the basics of using the music controls from the notch.'],
  ['04', 'Lyrics', 'Understand how to use the lyrics display when it is available.'],
  ['05', 'Smart Search', 'Use the search surface without leaving your current task.'],
  ['06', 'Pomodoro', 'Set up a focused work session with the Pomodoro timer.'],
  ['07', 'Todo', 'Keep and work through a simple list of next actions.'],
  ['08', 'Settings', 'Find the preferences DeNotch makes available to you.'],
  ['09', 'Application updates', 'How DeNotch receives future updates through Velopack.'],
  ['10', 'Troubleshooting', 'Common places to look when the experience is not behaving as expected.'],
];

export default function DocsPage() {
  return <div className="min-h-screen"><SiteHeader /><main><section className="hero-glow border-b border-[var(--line)]"><div className="shell py-20 lg:py-28"><Link href="/" className="text-link inline-flex items-center gap-2"><ArrowLeft size={14} /> Back home</Link><div className="mt-16 flex items-center gap-3"><span className="feature-mark h-10 w-10"><BookOpen size={18} /></span><p className="eyebrow">Documentation</p></div><h1 className="section-title mt-6 max-w-4xl">A calm place to find your way around.</h1><p className="section-copy mt-7">The DeNotch guide is organized around the moments you are most likely to need a little context. Product behavior stays the source of truth — this structure is ready to grow with it.</p></div></section><section className="shell py-16 lg:py-24"><div className="mb-10 max-w-xl"><p className="eyebrow">Guides</p><h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.05em]">Start with the part you need.</h2></div><div>{guides.map(([number, title, description]) => <div key={number} className="docs-row"><span className="text-xs text-[var(--dim)]">{number}</span><div><h3>{title}</h3><p className="mt-1.5">{description}</p></div><ChevronRight className="text-[var(--dim)]" size={18} /></div>)}</div><div className="mt-12 border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8"><p className="eyebrow">Need the source</p><p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">Release-specific notes and the official installer are maintained in the DeNotch updates repository.</p><a href="https://github.com/Andrejun1/DeNotch-Updates" target="_blank" rel="noreferrer" className="text-link mt-5 inline-flex items-center gap-2">Open the GitHub repository <ArrowUpRight size={14} /></a></div></section></main><SiteFooter /></div>;
}
