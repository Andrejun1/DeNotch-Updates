'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Download, Github, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { GITHUB_REPOSITORY_URL } from '@/lib/github';

const navigation = [
  { label: 'Features', href: '/features' },
  { label: 'Changelog', href: '/changelog' },
  { label: 'Documentation', href: '/docs' },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Image
        src="/denotch.png"
        alt="DeNotch icon"
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        className="rounded-[10px]"
      />
      <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white">DeNotch</span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="DeNotch home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <a className="nav-link inline-flex items-center gap-1.5" href={GITHUB_REPOSITORY_URL} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={13} strokeWidth={1.8} />
          </a>
          <Link href="/download" className="button button-small button-primary">
            <Download size={14} strokeWidth={2} />
            Download
          </Link>
        </nav>

        <button
          type="button"
          className="menu-button md:hidden"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="mobile-nav md:hidden">
          <nav className="shell flex flex-col gap-1 pb-5 pt-2" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`mobile-nav-link ${pathname === item.href ? 'mobile-nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
            <a className="mobile-nav-link inline-flex items-center gap-2" href={GITHUB_REPOSITORY_URL} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>
            <Link href="/download" onClick={() => setOpen(false)} className="button button-primary mt-3 justify-center">
              <Download size={15} />
              Download for Windows
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell grid gap-12 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <Link href="/" aria-label="DeNotch home">
            <Logo compact />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-[var(--muted)]">
            A smarter notch experience for your Windows desktop.
          </p>
          <p className="mt-8 text-xs text-[var(--dim)]">© {new Date().getFullYear()} DeNotch</p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <div className="flex flex-col items-start gap-3 text-sm text-[var(--muted)]">
            <Link href="/features" className="footer-link">Features</Link>
            <Link href="/changelog" className="footer-link">Changelog</Link>
            <Link href="/docs" className="footer-link">Documentation</Link>
            <Link href="/download" className="footer-link">Download</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <div className="flex flex-col items-start gap-3 text-sm text-[var(--muted)]">
            <a href={GITHUB_REPOSITORY_URL} target="_blank" rel="noreferrer" className="footer-link inline-flex items-center gap-2">
              <Github size={15} /> GitHub repository <ArrowUpRight size={13} />
            </a>
            <span className="text-[var(--dim)]">Built for Windows x64</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
