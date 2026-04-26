import Link from "next/link";
import type { Metadata } from "next";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Terms of Use | ITAfx Education",
  description: "Terms governing use of ITAfx Education website and study programs.",
};

export default function TermsPage() {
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
        <h1 className={s.title}>Terms of Use</h1>
        <p className={s.intro}>
          These Terms of Use (&quot;Terms&quot;) govern your interaction with the website, educational programs, and materials published by Institutional Trading Academy Ltd, operating as ITAfx Education (&quot;we&quot;, &quot;us&quot;, &quot;Company&quot;). By using our services you accept these Terms in full. If you disagree, please discontinue use immediately.
        </p>

        <h2 className={s.sectionTitle}>1. About the Company</h2>
        <p className={s.text}>
          Institutional Trading Academy Ltd (ITAfx) is a limited company formed under the laws of Saint Lucia, bearing company number <strong>2025-00535</strong>, with its registered office at ACE Corporate Services, Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia.
        </p>

        <h2 className={s.sectionTitle}>2. Scope of Services</h2>
        <p className={s.text}>
          ITAfx Education delivers <strong>educational content and informational resources exclusively</strong>. Our catalogue includes recorded lessons, reference documents, video modules, and supplementary study aids related to financial market analysis.
        </p>
        <div className={s.highlight}>
          <p><strong>Services we do NOT provide:</strong></p>
          <p>Investment advisory, financial planning, securities brokerage, portfolio administration, trade signals, buy/sell guidance, funded trading capital, third-party investment accounts, or any other service that would require regulatory authorization.</p>
        </div>

        <h2 className={s.sectionTitle}>3. Eligibility Requirements</h2>
        <p className={s.text}>
          Users must be <strong>18 years of age or older</strong> to access our services. By registering or purchasing a program you confirm that you meet this requirement and possess the legal capacity to form a binding contract.
        </p>
        <p className={s.text}>
          Our programs are not designed for people in financial distress, those with compulsive gambling behavior, or anyone with unhealthy monetary habits.
        </p>

        <h2 className={s.sectionTitle}>4. Account Obligations</h2>
        <p className={s.text}>
          You agree to supply accurate and current registration information. You bear responsibility for safeguarding your login credentials and for any activity conducted through your account.
        </p>

        <h2 className={s.sectionTitle}>5. Payment Terms</h2>
        <p className={s.text}>
          Prices are denominated in US Dollars (USD). Transactions are handled by third-party payment processors; we do not retain full card data. Completing a purchase confirms you have reviewed and accepted the relevant program description, pricing, and these Terms.
        </p>

        <h2 className={s.sectionTitle}>6. Refund Entitlement</h2>
        <p className={s.text}>
          A <strong>14-day money-back guarantee</strong> applies to all programs from the date of purchase. Full conditions and the refund procedure are described in our <Link href="/refund" style={{ color: "var(--highlight)" }}>Refund Policy</Link>.
        </p>

        <h2 className={s.sectionTitle}>7. Intellectual Property</h2>
        <p className={s.text}>
          All materials — text, video, graphics, code, and curricula — remain the intellectual property of Institutional Trading Academy Ltd or its licensors. Your purchase grants a limited, non-exclusive, non-transferable licence for personal educational use only.
        </p>
        <p className={s.text}>You must not:</p>
        <ul className={s.list}>
          <li className={s.listItem}>Reproduce, distribute, or publicly display any content</li>
          <li className={s.listItem}>Share login credentials with third parties</li>
          <li className={s.listItem}>Resell, sublicence, or exploit materials commercially</li>
          <li className={s.listItem}>Create derivative works from our content</li>
          <li className={s.listItem}>Use bots or scrapers to extract content</li>
        </ul>

        <h2 className={s.sectionTitle}>8. Risk Acknowledgement</h2>
        <div className={s.highlight}>
          <p><strong>Financial market participation carries substantial risk of loss, including total loss of capital.</strong></p>
          <p>The majority of participants in leveraged markets do not achieve sustained positive results. Historical performance — ours or anyone else&#39;s — does not predict future outcomes. Simulated exercises do not replicate live market conditions.</p>
          <p>Nothing on this website or in our educational materials represents a trade recommendation, solicitation, or advisory opinion. All content exists for didactic purposes. Financial decisions rest solely with the individual.</p>
        </div>

        <h2 className={s.sectionTitle}>9. Warranty Disclaimers</h2>
        <p className={s.text}>
          Services are provided on an &quot;as is&quot; and &quot;as available&quot; basis without express or implied warranties. We make no guarantees regarding uninterrupted access, error-free operation, or the achievement of any particular outcome from studying our materials.
        </p>

        <h2 className={s.sectionTitle}>10. Limitation of Liability</h2>
        <p className={s.text}>
          To the fullest extent permissible under applicable law, the Company and its officers, directors, employees, and affiliates shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use our services. Total liability is capped at the amount paid for the specific program in question within the twelve months preceding the claim.
        </p>

        <h2 className={s.sectionTitle}>11. Prohibited Activities</h2>
        <ul className={s.list}>
          <li className={s.listItem}>Using our services for unlawful purposes</li>
          <li className={s.listItem}>Misrepresenting identity or age</li>
          <li className={s.listItem}>Interfering with service infrastructure</li>
          <li className={s.listItem}>Attempting unauthorized access to any system component</li>
          <li className={s.listItem}>Using our branding to imply endorsement of a third-party product</li>
        </ul>

        <h2 className={s.sectionTitle}>12. Amendments</h2>
        <p className={s.text}>
          We may revise these Terms at any time. Significant changes will be communicated via the website or email. Continued use following a revision constitutes acceptance.
        </p>

        <h2 className={s.sectionTitle}>13. Applicable Law</h2>
        <p className={s.text}>
          These Terms are governed by the laws of Saint Lucia, excluding conflict-of-law rules. Disputes shall be resolved exclusively in the courts of Saint Lucia.
        </p>

        <h2 className={s.sectionTitle}>14. Contact Details</h2>
        <div className={s.contactBlock}>
          <p><strong>Institutional Trading Academy Ltd (ITAfx)</strong></p>
          <p>Rodney Court Building, Ground Floor, Rodney Bay, Gros Islet, Saint Lucia</p>
          <p>Company Number: 2025-00535</p>
          <p>Email: <a href="mailto:support@itafxeducation.com">support@itafxeducation.com</a></p>
        </div>
      </main>

      <footer className={s.footer}>
        <Link href="/terms">Terms</Link> &middot; <Link href="/privacy">Privacy</Link> &middot; <Link href="/cookies">Cookies</Link> &middot; <Link href="/refund">Refund</Link> &middot; <Link href="/risk">Risk Disclosure</Link>
        <div style={{ marginTop: 8 }}>&copy; 2026 ITAfx Education. Study material only.</div>
      </footer>
    </div>
  );
}
