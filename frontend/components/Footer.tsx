import Image from 'next/image';
import Link from 'next/link';
import { displaySerif } from '@/lib/home-fonts';
import { footerColumns, type FooterLink } from '@/components/site-nav';

type DirectoryBadge = {
  name: string;
  href: string;
  imageSrc?: string;
};

const FOOTER_CSS = `
.trace-site-footer{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}
.trace-site-footer a:focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:4px}
`;

const LINK = 'inline-flex min-h-11 items-center text-[#535663] transition-colors hover:text-[#121317] md:min-h-8';

function FooterItem({ link }: { link: FooterLink }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK}>
        {link.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  // Full page loads: the feed app, the RSS file and the affiliate redirect.
  if (link.document) return <a href={link.href} className={LINK}>{link.label}</a>;
  return <Link href={link.href} className={LINK}>{link.label}</Link>;
}

/**
 * The public site's footer, shared by the landing and every content page.
 * `variant` is kept for existing callers; both values now render the same
 * light editorial footer. `--footer-bg` / `--footer-line` still override the
 * background and top rule for pages that end on white.
 */
export default function Footer(
  props: { variant?: 'default' | 'landing'; directoryBadges?: DirectoryBadge[]; stocksBrewMedium?: string } = {},
) {
  const columns = footerColumns(props.stocksBrewMedium || 'footer');
  return (
    <footer
      data-variant={props.variant ?? 'default'}
      className={`trace-site-footer ${displaySerif.variable} border-t border-[var(--footer-line,#e7e8ec)] bg-[var(--footer-bg,#f8f8f6)] leading-[1.5] text-[#121317]`}
    >
      <style>{FOOTER_CSS}</style>
      <div className="mx-auto w-full max-w-[1320px] px-4 pb-10 pt-14 sm:px-6 sm:pt-16 lg:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] md:gap-x-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label="Trace home" className="inline-flex items-center gap-2 text-[#121317]">
              <span aria-hidden="true" className="font-[family-name:var(--font-hp-serif)] text-[31px] font-bold leading-none tracking-[-0.03em]">
                Trace
              </span>
              <Image src="/trace.webp" width={28} height={28} alt="" className="h-7 w-7" />
            </Link>
            <p className="mt-4 max-w-[290px] text-pretty text-[15px] leading-[1.6] text-[#535663]">
              The fastest way to catch up on tech and AI news.
            </p>
          </div>

          {columns.map(({ heading, links }) => (
            <nav key={heading} aria-label={heading} className="text-[14px]">
              <p className="mb-2 text-[13px] font-semibold text-[#121317]">{heading}</p>
              <ul className="grid">
                {links.map((link) => (
                  <li key={link.label}><FooterItem link={link} /></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {props.directoryBadges && props.directoryBadges.length > 0 && (
          <ul aria-label="Trace directory listings" className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            {props.directoryBadges.map((badge) => (
              <li key={badge.name}>
                <a href={badge.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center opacity-60 grayscale transition-opacity hover:opacity-100 md:min-h-8">
                  {/* eslint-disable-next-line @next/next/no-img-element -- third-party badge art of unknown size */}
                  {badge.imageSrc ? <img src={badge.imageSrc} alt={badge.name} className="h-5 w-auto" /> : <span className="text-[13px] text-[#535663]">{badge.name}</span>}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px] text-[#6b6e7a]">
          <p>© 2026 Trace</p>
          <p>Over a hundred sources, caught up in minutes.</p>
        </div>
      </div>
    </footer>
  );
}
