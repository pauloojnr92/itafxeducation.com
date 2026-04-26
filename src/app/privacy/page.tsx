import Link from "next/link";
import type { Metadata } from "next";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | ITAfx Education",
  description: "How ITAfx Education collects, processes, and safeguards your personal data.",
};

export default function PrivacyPage() {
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
        <h1 className={s.title}>Privacy Policy</h1>
        <p className={s.intro}>
          This Privacy Policy describes how Institutional Trading Academy Ltd, operating as ITAfx Education (&quot;we&quot;, &quot;us&quot;, &quot;Company&quot;), collects, processes, retains, and safeguards personal data when you interact with our website and services. We are committed to responsible data handling in compliance with applicable privacy legislation.
        </p>

        <h2 className={s.sectionTitle}>1. Data Controller</h2>
        <div className={s.contactBlock}>
          <p><strong>Institutional Trading Academy Ltd (ITAfx)</strong></p>
          <p>Rodney Court Building, Ground Floor, Rodney Bay, Gros Islet, Saint Lucia</p>
          <p>Company Number: 2025-00535</p>
          <p>Email: <a href="mailto:support@itafxeducation.com">support@itafxeducation.com</a></p>
        </div>

        <h2 className={s.sectionTitle}>2. Information We Gather</h2>
        <p className={s.text}><strong>Data you provide voluntarily:</strong></p>
        <ul className={s.list}>
          <li className={s.listItem}>Name, email, phone number, and country during registration or correspondence</li>
          <li className={s.listItem}>Payment details (handled by third-party processors — we never store full card numbers)</li>
          <li className={s.listItem}>Messages submitted through our contact form</li>
          <li className={s.listItem}>Age verification and consent records</li>
        </ul>
        <p className={s.text}><strong>Data gathered automatically:</strong></p>
        <ul className={s.list}>
          <li className={s.listItem}>IP address and estimated geographic region</li>
          <li className={s.listItem}>Browser, operating system, and device identifiers</li>
          <li className={s.listItem}>Browsing patterns, pages visited, and time on site</li>
          <li className={s.listItem}>Referral origins and campaign tags (UTM parameters)</li>
          <li className={s.listItem}>Cookies and comparable tracking mechanisms (see <Link href="/cookies" style={{ color: "var(--highlight)" }}>Cookie Policy</Link>)</li>
        </ul>

        <h2 className={s.sectionTitle}>3. Purpose of Processing</h2>
        <ul className={s.list}>
          <li className={s.listItem}><strong>Service fulfilment:</strong> Account creation, programme access, content delivery</li>
          <li className={s.listItem}><strong>Communication:</strong> Responding to enquiries, sending confirmations, service notifications</li>
          <li className={s.listItem}><strong>Transaction processing:</strong> Payment handling and fraud prevention</li>
          <li className={s.listItem}><strong>Analytics:</strong> Understanding site usage patterns and improving the experience</li>
          <li className={s.listItem}><strong>Marketing:</strong> Promotional messages sent only with prior consent — opt-out available at any time</li>
          <li className={s.listItem}><strong>Legal obligations:</strong> Compliance with applicable laws and regulations</li>
        </ul>

        <h2 className={s.sectionTitle}>4. Legal Grounds</h2>
        <ul className={s.list}>
          <li className={s.listItem}><strong>Contractual necessity:</strong> Processing required to deliver purchased services</li>
          <li className={s.listItem}><strong>Consent:</strong> Where you have given express permission (marketing, cookies)</li>
          <li className={s.listItem}><strong>Legitimate interest:</strong> Analytics, fraud prevention, and product improvement, balanced against your rights</li>
          <li className={s.listItem}><strong>Legal duty:</strong> Where required by applicable regulation</li>
        </ul>

        <h2 className={s.sectionTitle}>5. Sharing of Data</h2>
        <p className={s.text}>We do not sell personal data. We may share information with:</p>
        <ul className={s.list}>
          <li className={s.listItem}><strong>Payment processors:</strong> For secure transaction handling</li>
          <li className={s.listItem}><strong>Analytics providers:</strong> For site usage analysis (e.g., Google Analytics, Microsoft Clarity)</li>
          <li className={s.listItem}><strong>Advertising platforms:</strong> For campaign measurement (e.g., Meta Pixel), using anonymised data where feasible</li>
          <li className={s.listItem}><strong>Support tools:</strong> For managing customer enquiries</li>
          <li className={s.listItem}><strong>Authorities:</strong> When legally compelled or to protect our rights</li>
        </ul>

        <h2 className={s.sectionTitle}>6. Cross-Border Transfers</h2>
        <p className={s.text}>
          Your data may be processed in countries outside your own, some of which may offer different levels of protection. We apply suitable safeguards such as standard contractual clauses where required.
        </p>

        <h2 className={s.sectionTitle}>7. Retention Periods</h2>
        <ul className={s.list}>
          <li className={s.listItem}>Account and purchase records: duration of your account plus up to 5 years post-closure</li>
          <li className={s.listItem}>Marketing consent logs: until you revoke consent</li>
          <li className={s.listItem}>Analytics data: retained in anonymised form</li>
          <li className={s.listItem}>Contact submissions: up to 2 years</li>
        </ul>

        <h2 className={s.sectionTitle}>8. Your Rights</h2>
        <p className={s.text}>Depending on your jurisdiction you may:</p>
        <ul className={s.list}>
          <li className={s.listItem}><strong>Access:</strong> Obtain a copy of data we hold about you</li>
          <li className={s.listItem}><strong>Rectification:</strong> Correct inaccurate or incomplete records</li>
          <li className={s.listItem}><strong>Erasure:</strong> Request deletion, subject to legal retention obligations</li>
          <li className={s.listItem}><strong>Restriction:</strong> Limit processing in certain circumstances</li>
          <li className={s.listItem}><strong>Portability:</strong> Receive your data in a structured, machine-readable format</li>
          <li className={s.listItem}><strong>Objection:</strong> Object to processing based on legitimate interest or for marketing</li>
          <li className={s.listItem}><strong>Withdraw consent:</strong> Revoke any previously given consent</li>
        </ul>
        <p className={s.text}>
          To exercise these rights, write to <a href="mailto:support@itafxeducation.com" style={{ color: "var(--highlight)" }}>support@itafxeducation.com</a>. We respond within 30 days.
        </p>

        <h2 className={s.sectionTitle}>9. Security Measures</h2>
        <p className={s.text}>
          We deploy appropriate technical and organisational safeguards — including TLS encryption, access restrictions, and periodic security reviews — to protect personal data against unauthorised access, alteration, or destruction.
        </p>

        <h2 className={s.sectionTitle}>10. Minors</h2>
        <p className={s.text}>
          Our services are not intended for anyone under 18. We do not knowingly collect data from minors. If such data is identified, contact us and we will promptly delete it.
        </p>

        <h2 className={s.sectionTitle}>11. Policy Updates</h2>
        <p className={s.text}>
          We may revise this policy periodically. Material changes will be communicated via our website or by email. The date at the top of this page reflects the latest revision.
        </p>

        <h2 className={s.sectionTitle}>12. Contact</h2>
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
