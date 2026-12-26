import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Download, ExternalLink, FileDown } from 'lucide-react';
import { ReleaseCard } from '@/components/release-card';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { GITHUB_REPOSITORY_URL, formatBytes, formatReleaseDate, getInstallerAsset, getReleaseData } from '@/lib/github';

export const metadata = { title: 'Download' };

export const dynamic = 'force-dynamic';

export default async function DownloadPage() {
  const { releases, error } = await getReleaseData();
  const latest = releases[0] ?? null;
  const installer = getInstallerAsset(latest);

  return <div className="min-h-screen"><SiteHeader /><main>
    <section className="hero-glow border-b border-[var(--line)]"><div className="shell py-20 lg:py-28"><Link href="/" className="text-link inline-flex items-center gap-2"><ArrowLeft size={14} /> Back home</Link><p className="eyebrow mt-16">Download DeNotch</p><h1 className="section-title mt-5 max-w-3xl">The latest build, straight from GitHub.</h1><p className="section-copy mt-7">DeNotch is distributed through GitHub Releases. The installer below is selected from the stable release feed and uses the Velopack setup asset.</p></div></section>
    <section className="shell py-20 lg:py-28"><div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
      <div>{error ? <div className="status-box">{error} The download button will return as soon as the release feed is available again.</div> : latest && installer ? <><div className="mb-8 flex flex-wrap items-center gap-3"><span className="version-tag">{latest.tagName}</span><span className="text-xs text-[var(--muted)]">Published {formatReleaseDate(latest.publishedAt)}</span></div><h2 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white">Download for Windows</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[var(--muted)]">The standard Windows x64 installer for DeNotch. It is kept in sync with the latest stable release published by the DeNotch updates repository.</p><a href={installer.downloadUrl} className="button button-primary mt-8"><Download size={16} /> Download {installer.name}</a><div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--dim)]"><span className="inline-flex items-center gap-2"><FileDown size={13} /> {formatBytes(installer.size)}</span><span>Windows x64</span><span>Velopack installer</span></div></> : <div className="status-box">There is no stable installer available right now. Please check the release history for the latest published assets.</div>}</div>
      <aside className="border border-[var(--line)] bg-[var(--surface)] p-7"><p className="eyebrow">System requirements</p><ul className="mt-6 space-y-4 text-sm text-[var(--muted)]">{['Windows x64', 'A stable internet connection for release downloads', 'The installer published with the selected stable release'].map((item) => <li key={item} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-[var(--cyan)]" size={16} />{item}</li>)}</ul><div className="mt-8 border-t border-[var(--line)] pt-6"><a href={GITHUB_REPOSITORY_URL} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-2">View all GitHub releases <ExternalLink size={13} /></a></div></aside>
    </div></section>
    {latest && <section className="border-t border-[var(--line)]"><div className="shell py-20 lg:py-28"><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Release notes</p><h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.05em] text-white">What changed in {latest.tagName}</h2></div><Link href="/changelog" className="text-link inline-flex items-center gap-2">Full changelog <ArrowRight size={14} /></Link></div><ReleaseCard release={latest} featured /></div></section>}
  </main><SiteFooter /></div>;
}
