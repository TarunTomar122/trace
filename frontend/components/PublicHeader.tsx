"use client";

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { displaySerif } from '@/lib/home-fonts';
import { trackLandingCTAClicked } from '@/lib/posthog';
import { FEED_HREF, MOBILE_LINKS, PRIMARY_LINKS, isCurrentSection } from '@/components/site-nav';

// Sticky header height; anchors and tabbing land just below it (see HEADER_CSS).
const HEADER_CSS = `
:root:has(.trace-site-header){scroll-padding-top:76px}
.trace-site-header{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}
.trace-site-header a:focus-visible,.trace-site-header button:focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:6px}
`;

/**
 * The public site's header, shared by the landing and every content page:
 * serif wordmark with the bulb, plain page links, a quiet Subscribe and the
 * blue "Open feed" button. Below 1100px the links move into a menu panel.
 */
export default function PublicHeader({
  subscribeHref = '/brief#subscribe',
}: {
  /**
   * Where "Subscribe" goes: the form on /brief by default, or a same-page
   * anchor (`#subscribe`, `#join`) on pages with their own form, which then
   * also gets the cursor.
   */
  subscribeHref?: string;
} = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedOn, setOpenedOn] = useState(pathname);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // A navigation closes the menu (adjusting state during render, not in an effect).
  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    // The menu only exists below 1100px; widening the window closes it.
    const wide = window.matchMedia('(min-width: 1100px)');
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  // Same event as the homepage's old nav link, so the landing CTA numbers carry on.
  const onFeedClick = () => {
    setOpen(false);
    if (pathname === '/') trackLandingCTAClicked('read', 'nav', { destination: 'feed' });
  };
  // A same-page form: once the anchor has scrolled, put the cursor in the email field.
  const onSubscribeClick = () => {
    setOpen(false);
    if (!subscribeHref.startsWith('#')) return;
    window.setTimeout(() => {
      document.querySelector<HTMLInputElement>(`${subscribeHref} input[type="email"]`)?.focus({ preventScroll: true });
    }, 350);
  };

  const current = (href: string) => (isCurrentSection(pathname, href) ? 'page' : undefined);

  return (
    <header
      ref={headerRef}
      className={`trace-site-header ${displaySerif.variable} sticky top-0 z-50 bg-white leading-[1.5] text-[#121317]`}
    >
      <style>{HEADER_CSS}</style>
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center gap-4 px-4 sm:gap-8 sm:px-6 lg:px-10">
        <Link href="/" aria-label="Trace home" className="flex shrink-0 items-center gap-2 text-[#121317]">
          <span aria-hidden="true" className="font-[family-name:var(--font-hp-serif)] text-[31px] font-bold leading-none tracking-[-0.03em]">
            Trace
          </span>
          <Image src="/trace.webp" width={28} height={28} alt="" className="h-7 w-7" priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 whitespace-nowrap text-[15px] font-medium min-[1100px]:flex">
          {PRIMARY_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="py-2 text-[#535663] decoration-[1.5px] underline-offset-[7px] transition-colors hover:text-[#121317] aria-[current=page]:text-[#121317] aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Link
            href={subscribeHref}
            onClick={onSubscribeClick}
            className="hidden h-10 items-center whitespace-nowrap rounded-[9px] px-3 text-[15px] font-medium text-[#535663] transition-colors hover:text-[#121317] sm:inline-flex"
          >
            Subscribe
          </Link>
          <Link
            href={FEED_HREF}
            onClick={onFeedClick}
            className="inline-flex h-10 items-center whitespace-nowrap rounded-[9px] bg-[#ecf0ff] px-4 text-[15px] font-semibold text-[#1636c8] transition-colors hover:bg-[#e0e7ff] sm:px-5"
          >
            Open feed
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
            className="-mr-1 inline-flex size-11 items-center justify-center rounded-[9px] text-[#121317] transition-colors hover:bg-[#f3f4f7] min-[1100px]:hidden"
          >
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id={menuId}
        aria-label="Site"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-[#e7e8ec] bg-white shadow-[0_18px_32px_-18px_rgba(18,19,23,0.22)] min-[1100px]:hidden"
      >
        <ul className="mx-auto grid w-full max-w-[1320px] px-4 pb-5 pt-2 sm:grid-cols-2 sm:gap-x-8 sm:px-6 lg:px-10">
          {MOBILE_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={current(href)}
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center font-[family-name:var(--font-hp-serif)] text-[23px] font-medium leading-tight tracking-[-0.01em] text-[#121317] aria-[current=page]:text-[#1636c8]"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mx-auto flex w-full max-w-[1320px] flex-wrap gap-3 px-4 pb-6 sm:px-6 lg:px-10">
          <Link
            href={subscribeHref}
            onClick={onSubscribeClick}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-[9px] bg-[#1636c8] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0d258f] sm:flex-none"
          >
            Get the daily brief
          </Link>
          <Link
            href={FEED_HREF}
            onClick={onFeedClick}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-[9px] bg-[#ecf0ff] px-5 text-[15px] font-semibold text-[#1636c8] transition-colors hover:bg-[#e0e7ff] sm:flex-none"
          >
            Open feed
          </Link>
        </div>
      </nav>
    </header>
  );
}
