import Link from 'next/link';
import { ArrowUpRight, CalendarDays, Download, FileArchive } from 'lucide-react';
import {
  formatBytes,
  formatReleaseDate,
  getInstallerAsset,
  type Release,
} from '@/lib/github';

function ReleaseNotes({ body }: { body: string }) {
  const lines = body ? body.split(/\\r?\\n/) : ['No release notes were provided for this version.'];

  return (
    <div className="release-notes">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        const heading = trimmed.match(/^#{1,3}\\s+(.+)$/);
        const bullet = trimmed.match(/^[-*]\\s+(.+)$/);

        if (!trimmed) return <div key={`space-${index}`} className="h-2" />;
        if (heading) return <h3 key={`heading-${index}`} className="mb-2 mt-4 font-sans text-sm font-semibold text-white first:mt-0">{heading[1]}</h3>;
        if (bullet) return <p key={`bullet-${index}`} className="flex gap-2"><span className="text-[var(--blue)]">—</span><span>{bullet[1]}</span></p>;
        return <p key={`line-${index}`}>{trimmed}</p>;
      })}
    </div>
  );
}

export function ReleaseCard({ release, featured = false }: { release: Release; featured?: boolean }) {
  const installer = getInstallerAsset(release);

  return (
    <article className={`release-card ${featured ? 'release-card-featured' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="version-tag">{release.tagName}</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
              <CalendarDays size={13} /> {formatReleaseDate(release.publishedAt)}
            </span>
          </div>
          <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-white">{release.name}</h2>
        </div>
        <a href={release.htmlUrl} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-1.5">
          View on GitHub <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="mt-7"><ReleaseNotes body={release.body} /></div>

      <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-5">
        {installer ? (
          <a href={installer.downloadUrl} className="button button-primary button-small">
            <Download size={14} /> Download installer
          </a>
        ) : (
          <span className="text-xs text-[var(--warning)]">Installer asset not available for this release.</span>
        )}
        {installer && <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]"><FileArchive size={13} /> {formatBytes(installer.size)}</span>}
        {featured && <Link href="/download" className="text-link ml-auto">Installation details <ArrowUpRight size={14} /></Link>}
      </div>
    </article>
  );
}
