import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import PublicHeader from '@/components/PublicHeader';

/**
 * New-design shell for content pages (blog, compare, legal, etc.), with the
 * shared site header and footer unless `chrome` is false.
 * Re-maps the legacy design tokens to the X-light palette inside its scope,
 * so existing pages re-skin automatically without touching their internals.
 */
export default function PageShell({ children, wide = false, chrome = true }: { children: ReactNode; wide?: boolean; chrome?: boolean }) {
  const styleEl = <style>{css}</style>;

  if (!chrome) {
    // token remap + font only: no chrome (pages that render their own header/footer)
    return (
      <div className="pg pg-nochrome">
        {styleEl}
        {children}
      </div>
    );
  }

  return (
    <div className="pg">
      {styleEl}
      <PublicHeader />
      <div className={`pg-body${wide ? ' wide' : ''}`}>{children}</div>
      <Footer />
    </div>
  );
}

const css = `
.pg {
  /* re-map legacy tokens to the new X-light palette */
  --background: #ffffff;
  --foreground: #0f1419;
  --primary: #0f1419;
  --primary-foreground: #ffffff;
  --secondary: #536471;
  --border: #eff3f4;
  --surface: #ffffff;
  --surface-secondary: #f7f9f9;
  --surface-tertiary: #eff3f4;
  --accent: #1d9bf0;
  --accent-foreground: #ffffff;
  --tab-inactive: #71767b;
  background: #ffffff;
  color: var(--foreground);
  min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
  font-size: 15px; line-height: 20px;
}
.pg-body { max-width: 720px; margin: 0 auto; padding: 44px 20px 72px; }
.pg-body.wide { max-width: 1000px; }
.pg-body h1 { font-size: clamp(1.9rem, 4vw, 2.7rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
.pg-body h2 { font-size: 22px; font-weight: 750; letter-spacing: -0.02em; line-height: 1.25; margin-top: 2.2em; }
.pg-body a { color: #1d9bf0; }
`;
