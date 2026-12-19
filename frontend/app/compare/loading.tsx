import PublicHeader from "@/components/PublicHeader";
import { HOME_FONT_VARS } from "@/lib/home-fonts";
import { GUIDE_PAGES_CSS } from "@/lib/guide-pages-css";

export default function CompareLoading() {
  return (
    <div className={`gp ${HOME_FONT_VARS}`}>
      <style>{GUIDE_PAGES_CSS}</style>
      <PublicHeader />
      <main aria-busy="true">
        <div className="gp-wrap gp-hero" aria-hidden="true">
          <span className="gp-sk" style={{ width: 140, height: 14, marginBottom: 22 }} />
          <span className="gp-sk" style={{ width: "min(720px, 92%)", height: 52, marginBottom: 14 }} />
          <span className="gp-sk" style={{ width: "min(480px, 70%)", height: 52 }} />
          <span className="gp-sk" style={{ width: "min(600px, 90%)", height: 18, marginTop: 30 }} />
          <span className="gp-sk" style={{ width: "min(460px, 72%)", height: 18, marginTop: 12 }} />
        </div>
        <div className="gp-wrap" aria-hidden="true">
          <ul className="gp-entries is-three">
            {Array.from({ length: 6 }, (_, i) => (
              <li key={i} style={{ display: "grid", gap: 12, padding: "24px 0 30px" }}>
                <span className="gp-sk" style={{ width: "80%", height: 28 }} />
                <span className="gp-sk" style={{ width: "100%", height: 14 }} />
                <span className="gp-sk" style={{ width: "70%", height: 14 }} />
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
