import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ReleaseCard } from '@/components/release-card';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { getReleaseData } from '@/lib/github';

export const metadata = { title: 'Changelog' };

export const dynamic = 'force-dynamic';

export default async function ChangelogPage() {
  const { releases, error } = await getReleaseData();

  return <div className="min-h-screen"><SiteHeader /><main><section className="hero-glow border-b border-[var(--line)]"><div className="shell py-20 lg:py-28"><Link href="/" className="text-link inline-flex items-center gap-2"><ArrowLeft size={14} /> Back home</Link><p className="eyebrow mt-16">Release history</p><h1 className="section-title mt-5 max-w-3xl">A clear record of what shipped.</h1><p className="section-copy mt-7">Stable DeNotch releases, fetched directly from the official updates repository. Drafts and prereleases stay out of this timeline.</p></div></section><section className="shell py-16 lg:py-24"><div className="mb-10 flex items-center justify-between gap-4"><p className="text-sm text-[var(--muted)]">{releases.length} stable {releases.length === 1 ? 'release' : 'releases'}</p><Link href="/download" className="text-link inline-flex items-center gap-2">Download latest <ArrowRight size={14} /></Link></div>{error ? <div className="status-box">{error}</div> : releases.length ? <div>{releases.map((release, index) => <ReleaseCard key={release.id} release={release} featured={index === 0} />)}</div> : <div className="status-box">No stable releases are available yet.</div>}</section></main><SiteFooter /></div>;
}
