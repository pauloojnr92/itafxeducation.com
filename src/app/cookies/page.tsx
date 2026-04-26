import Link from "next/link";
import type { Metadata } from "next";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Cookie Policy | ITAfx Education",
  description: "How ITAfx Education uses cookies and similar technologies on its website.",
};

export default function CookiesPage() {
  return (
    <div className={s.page}>
      <header className={s.header}>
        <div className={s.headerInner}>
          <Link href="/" className={s.logo}><span className={s.logoMark} />ITAfx Education</Link>
          <Link href="/" className={s.backLink}>&larr; Home</Link>
        </div>
      </header>

      <main className={s.main}>
        <p className={s.lastUpdated}>Last updated: April 25, 2026</p>
        <h1 className={s.title}>Cookie Policy</h1>
        <p className={s.intro}>
          This document explains how Institutional Trading Academy Ltd, operating as ITAfx Education (&quot;we&quot;, &quot;us&quot;), employs cookies and comparable tracking mechanisms when you visit our site. Continued use of this website constitutes acceptance of the practices described here.
        </p>

        <h2 className={s.sectionTitle}>1. What Cookies Are</h2>
        <p className={s.text}>
          Cookies are small data files stored on your device by your browser. They help websites recall preferences and understand usage patterns. Session cookies expire when the browser closes; persistent cookies remain for a defined period.
        </p>

        <h2 className={s.sectionTitle}>2. Categories of Cookies We Use</h2>

        <p className={s.text}><strong>Essential Cookies</strong></p>
        <p className={s.text}>
          Required for core site functionality — navigation, secure access, and session continuity. These cookies do not collect marketing data and cannot be disabled without impairing the site.
        </p>

        <p className={s.text}><strong>Analytics Cookies</strong></p>
        <p className={s.text}>
          Help us understand visitor behavior so we can improve content and usability. Data is aggregated.
        </p>
        <ul className={s.list}>
          <li className={s.listItem}><strong>Google Analytics:</strong> Tracks traffic volume, page views, session length, and navigation flow. Data anonymised where possible.</li>
          <li className={s.listItem}><strong>Microsoft Clarity:</strong> Captures session recordings and heatmaps for UX improvement. Personal identifiers are masked.</li>
        </ul>

        <p className={s.text}><strong>Advertising Cookies</strong></p>
        <p className={s.text}>
          Used to evaluate campaign effectiveness and deliver relevant information.
        </p>
        <ul className={s.list}>
          <li className={s.listItem}><strong>Meta Pixel (Facebook):</strong> Monitors conversions from Meta advertisements, supports audience creation, and measures ad performance. Subject to Meta&#39;s data policy.</li>
        </ul>

        <p className={s.text}><strong>Functionality Cookies</strong></p>
        <p className={s.text}>
          Store your preferences (such as language choice) and enable enhanced features. May originate from third-party services integrated into our site.
        </p>

        <h2 className={s.sectionTitle}>3. Third-Party Cookies</h2>
        <p className={s.text}>
          Certain cookies are set by external services rendered on our pages. We do not control these cookies; their respective operators govern them under their own policies. We recommend reviewing:
        </p>
        <ul className={s.list}>
          <li className={s.listItem}>Google Analytics: <span style={{ color: "var(--txt-dim)" }}>policies.google.com/privacy</span></li>
          <li className={s.listItem}>Microsoft Clarity: <span style={{ color: "var(--txt-dim)" }}>privacy.microsoft.com</span></li>
          <li className={s.listItem}>Meta (Facebook): <span style={{ color: "var(--txt-dim)" }}>facebook.com/privacy</span></li>
        </ul>

        <h2 className={s.sectionTitle}>4. Cookie Management</h2>
        <p className={s.text}>
          Your browser settings allow you to:
        </p>
        <ul className={s.list}>
          <li className={s.listItem}>Inspect and remove individual cookies</li>
          <li className={s.listItem}>Block all third-party cookies</li>
          <li className={s.listItem}>Block cookies from particular domains</li>
          <li className={s.listItem}>Prevent all cookies from being stored</li>
          <li className={s.listItem}>Auto-delete cookies at session end</li>
        </ul>
        <p className={s.text}>
          Restricting cookies may degrade your experience and disable certain site features.
        </p>

        <h2 className={s.sectionTitle}>5. Revisions</h2>
        <p className={s.text}>
          We may revise this Cookie Policy to reflect changes in technology or regulation. The revision date at the top of this page indicates the latest version.
        </p>

        <h2 className={s.sectionTitle}>6. Contact</h2>
        <div className={s.contactBlock}>
          <p><strong>Institutional Trading Academy Ltd (ITAfx)</strong></p>
          <p>Email: <a href="mailto:support@itafxeducation.com">support@itafxeducation.com</a></p>
          <p>Rodney Court Building, Ground Floor, Rodney Bay, Gros Islet, Saint Lucia</p>
        </div>
      </main>

      <footer className={s.footer}>
        <Link href="/terms">Terms</Link> &middot; <Link href="/privacy">Privacy</Link> &middot; <Link href="/cookies">Cookies</Link> &middot; <Link href="/refund">Refund</Link> &middot; <Link href="/risk">Risk Disclosure</Link>
        <div style={{ marginTop: 8 }}>&copy; 2026 ITAfx Education. Study material only.</div>
      </footer>
    </div>
  );
}
