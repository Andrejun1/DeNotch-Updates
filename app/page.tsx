import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Captions,
  ListTodo,
  Music2,
  Search,
  SlidersHorizontal,
  Timer,
} from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { formatBytes, formatReleaseDate, getInstallerAsset, getReleaseData } from '@/lib/github';

const features = [
  { number: '01', icon: Music2, title: 'Music controls', description: 'Keep the controls for what is playing close without opening another window.' },
  { number: '02', icon: Captions, title: 'Lyrics display', description: 'Follow along when the moment calls for more than a title and an artist.' },
  { number: '03', icon: Search, title: 'Smart Search', description: 'Find what you need from the notch instead of breaking your flow.' },
  { number: '04', icon: Timer, title: 'Pomodoro timer', description: 'Give focused work a visible rhythm with a timer that stays within reach.' },
  { number: '05', icon: ListTodo, title: 'Todo management', description: 'Keep the next thing in view without turning your desktop into a dashboard.' },
  { number: '06', icon: SlidersHorizontal, title: 'Customization', description: 'Shape the experience around how you use your Windows desktop.' },
];

export default async function Home() {
  const { releases, error } = await getReleaseData();
  const latest = releases[0] ?? null;
  const installer = getInstallerAsset(latest);

  return (
    <div className="min-h-screen overflow-hidden">
      <SiteHeader />
      <main>
        <section className="hero-glow border-b border-[var(--line)]">
          <div className="shell grid gap-16 pb-24 pt-24 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-20 lg:pb-32 lg:pt-32">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--blue)]" />
                <span className="eyebrow">Windows desktop companion</span>
              </div>
              <h1 className="hero-title">Your Windows, Reimagined.</h1>
              <p className="mt-8 max-w-lg text-lg leading-8 text-[var(--muted)]">
                A smarter notch experience for your Windows desktop. Music, productivity, and useful information — right where you need them.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                {installer ? (
                  <a href={installer.downloadUrl} className="button button-primary">
                    Download for Windows <ArrowRight size={16} />
                  </a>
                ) : (
                  <Link href="/download" className="button button-primary">
                    View download options <ArrowRight size={16} />
                  </Link>
                )}
                <Link href="#experience" className="button button-quiet">Explore DeNotch</Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--dim)]">
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" /> Windows x64</span>
                {latest ? <span>Latest stable {latest.tagName}</span> : <span>Release feed unavailable</span>}
              </div>
            </div>

            <div className="product-stage flex items-center justify-center">
              <span className="stage-label">Product mark / DeNotch</span>
              <Image src="/denotch.png" alt="DeNotch official application icon" width={620} height={620} className="stage-icon" priority />
              <div className="stage-meta">
                <div>
                  <p>Designed to stay out of the way</p>
                  <strong>Useful, when you need it.</strong>
                </div>
                <p className="font-mono">01 / 01</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="shell py-24 lg:py-36">
          <div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="eyebrow">The experience</p>
              <h2 className="section-title mt-5">The useful parts of your desktop, brought forward.</h2>
              <p className="section-copy mt-7">DeNotch is a lightweight Windows companion for the moments that benefit from a little more context — without another full-size app competing for attention.</p>
            </div>
            <div>
              <div className="numbered-rule">
                <span className="number">01</span>
                <div><h3 className="font-display text-xl font-semibold tracking-[-0.035em]">A notch that earns its place</h3><p className="mt-2 max-w-lg text-sm leading-6 text-[var(--muted)]">The supplied DeNotch icon is the visual signal for a small layer of information, controls, and focus on Windows.</p></div>
              </div>
              <div className="numbered-rule">
                <span className="number">02</span>
                <div><h3 className="font-display text-xl font-semibold tracking-[-0.035em]">Quick interactions, less context switching</h3><p className="mt-2 max-w-lg text-sm leading-6 text-[var(--muted)]">Music, a timer, a todo, or a search should be close enough to use and quiet enough to leave alone.</p></div>
              </div>
              <div className="numbered-rule">
                <span className="number">03</span>
                <div><h3 className="font-display text-xl font-semibold tracking-[-0.035em]">Built around your rhythm</h3><p className="mt-2 max-w-lg text-sm leading-6 text-[var(--muted)]">Use the pieces that matter to you, then get back to whatever is already on your screen.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-[var(--line)] bg-[#0a0d12]">
          <div className="shell py-24 lg:py-32">
            <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div><p className="eyebrow">What is inside</p><h2 className="section-title mt-5">A small surface for useful things.</h2></div>
              <p className="section-copy lg:max-w-sm">Every feature has the same job: give you just enough information to keep moving.</p>
            </div>
            <div className="grid gap-x-10 md:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return <div key={feature.number} className="feature-index"><span className="feature-index-number">{feature.number}</span><div><span className="feature-mark mb-5"><Icon size={19} strokeWidth={1.6} /></span><h3>{feature.title}</h3><p>{feature.description}</p></div></div>;
              })}
            </div>
            <div className="mt-12"><Link href="/features" className="text-link inline-flex items-center gap-2">Explore all features <ArrowRight size={14} /></Link></div>
          </div>
        </section>

        <section className="feature-band">
          <div className="shell relative z-10 grid gap-14 py-24 lg:grid-cols-[1fr_.8fr] lg:items-center lg:py-36">
            <div><p className="eyebrow">Product philosophy</p><h2 className="section-title mt-5">Less dashboard. More desktop.</h2><p className="section-copy mt-7">DeNotch is made for the space between wanting a shortcut and opening a full application. A focused layer for the things you reach for throughout the day.</p></div>
            <div className="border-l border-[var(--line-strong)] pl-7 lg:pl-10"><p className="text-2xl leading-9 tracking-[-0.035em] text-white">“Useful information, right where you need it.”</p><p className="mt-5 text-sm text-[var(--muted)]">The idea behind DeNotch</p></div>
          </div>
        </section>

        <section className="shell py-24 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:items-end lg:gap-24">
            <div><p className="eyebrow">Ready when you are</p><h2 className="section-title mt-5">Make a little more room for what matters.</h2></div>
            <div>
              {latest && installer ? <div className="border-t border-[var(--line)] pt-5"><div className="flex flex-wrap items-center justify-between gap-5"><div><p className="text-sm text-[var(--muted)]">Latest stable release</p><p className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{latest.tagName}</p></div><div className="text-left sm:text-right"><p className="text-sm text-[var(--muted)]">{formatReleaseDate(latest.publishedAt)} · {formatBytes(installer.size)}</p><a href={installer.downloadUrl} className="button button-primary mt-4">Download for Windows <ArrowRight size={16} /></a></div></div></div> : <div className="status-box">The latest release could not be loaded. Open the download page to try again or browse the release history.</div>}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
