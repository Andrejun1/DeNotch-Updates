import Link from 'next/link';
import { ArrowLeft, ArrowRight, BatteryMedium, Captions, Clock3, ListTodo, Music2, Search, SlidersHorizontal, Timer } from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/site-shell';

export const metadata = { title: 'Features' };

const features = [
  { icon: Music2, index: '01', title: 'Music controls', text: 'Keep playback close to the top of your workspace, ready for the small decisions that make a listening session feel yours.' },
  { icon: Captions, index: '02', title: 'Lyrics display', text: 'Bring lyrics into the same compact experience when you want the words to stay with the music.' },
  { icon: Search, index: '03', title: 'Smart Search', text: 'Use the notch as a quick route to search instead of leaving the task already in front of you.' },
  { icon: Timer, index: '04', title: 'Pomodoro timer', text: 'Give a focused block a beginning and an end with a timer designed to remain visible without taking over.' },
  { icon: ListTodo, index: '05', title: 'Todo management', text: 'Keep a short list of what is next where it can help you move through the day.' },
  { icon: Clock3, index: '06', title: 'Clock', text: 'See the time at a glance as part of the same quiet desktop layer.' },
  { icon: BatteryMedium, index: '07', title: 'Battery information', text: 'Keep battery context close while you work, play, or move between places.' },
  { icon: SlidersHorizontal, index: '08', title: 'Customization', text: 'Make the experience feel at home on your desktop through the options DeNotch provides.' },
];

export default function FeaturesPage() {
  return <div className="min-h-screen"><SiteHeader /><main><section className="hero-glow border-b border-[var(--line)]"><div className="shell py-20 lg:py-28"><Link href="/" className="text-link inline-flex items-center gap-2"><ArrowLeft size={14} /> Back home</Link><p className="eyebrow mt-16">Features</p><h1 className="section-title mt-5 max-w-4xl">Small tools, arranged around the way you work.</h1><p className="section-copy mt-7">DeNotch brings a handful of useful surfaces to one consistent place on Windows. No extra dashboard to manage — just the parts you reach for.</p></div></section><section className="shell py-16 lg:py-24"><div className="grid gap-x-12 md:grid-cols-2">{features.map((feature) => { const Icon = feature.icon; return <article key={feature.index} className="feature-index py-9"><span className="feature-index-number">{feature.index}</span><div><span className="feature-mark mb-6"><Icon size={20} strokeWidth={1.6} /></span><h2 className="font-display text-2xl font-semibold tracking-[-0.045em]">{feature.title}</h2><p className="mt-3 max-w-md text-sm leading-7 text-[var(--muted)]">{feature.text}</p></div></article>; })}</div></section><section className="feature-band"><div className="shell relative z-10 grid gap-8 py-20 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:py-28"><div><p className="eyebrow">The shape of it</p><h2 className="section-title mt-5">Visible enough to help. Quiet enough to forget.</h2></div><div><p className="max-w-lg text-base leading-8 text-[var(--muted)]">The DeNotch experience is designed as a companion to your desktop, not a replacement for it. Each feature has a clear reason to be there.</p><Link href="/download" className="text-link mt-7 inline-flex items-center gap-2">Get DeNotch for Windows <ArrowRight size={14} /></Link></div></div></section></main><SiteFooter /></div>;
}
