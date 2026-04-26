import Link from "next/link";
import type { Metadata } from "next";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Risk Disclosure | ITAfx Education",
  description: "Complete risk disclosure. Financial market participation carries significant risk. Educational material only.",
};

export default function RiskPage() {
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
        <h1 className={s.title}>Risk Disclosure</h1>
        <p className={s.intro}>
          This Risk Disclosure Statement is issued by Institutional Trading Academy Ltd, operating as ITAfx Education. Read it completely before enrolling in any of our study programmes. Transparency on risk is central to our educational philosophy.
        </p>

        <h2 className={s.sectionTitle}>1. What We Provide</h2>
        <p className={s.text}>
          ITAfx Education delivers <strong>educational and informational content exclusively</strong>. We hold no licence as a securities broker, distributor, adviser, asset manager, or analyst under any jurisdiction.
        </p>
        <div className={s.highlight}>
          <p><strong>Nothing on this website or within our study materials constitutes a recommendation, solicitation, offer, or investment advice.</strong> All content is didactic. Financial decisions remain the sole responsibility of each individual, who should consult appropriately licensed professionals where warranted.</p>
        </div>

        <h2 className={s.sectionTitle}>2. The Reality of Loss</h2>
        <p className={s.text}>
          Engaging with financial markets — including equities, foreign exchange, derivatives, CFDs, futures, options, and other instruments — involves <strong>substantial risk of financial loss</strong>.
        </p>
        <ul className={s.list}>
          <li className={s.listItem}>Partial or total loss of committed capital is possible</li>
          <li className={s.listItem}>Certain leveraged products can produce losses exceeding the initial outlay</li>
          <li className={s.listItem}>Markets may move sharply and adversely without warning</li>
          <li className={s.listItem}>Liquidity conditions can deteriorate unexpectedly</li>
          <li className={s.listItem}>Technology failures, execution delays, and slippage are inherent to market activity</li>
        </ul>

        <h2 className={s.sectionTitle}>3. Statistical Context</h2>
        <div className={s.highlight}>
          <p><strong>Research published by financial regulators across numerous jurisdictions consistently demonstrates that a majority of retail market participants incur losses.</strong></p>
          <p>No methodology, strategy, indicator, course, mentorship programme, or platform removes this risk. ITAfx Education makes no claim to the contrary.</p>
        </div>

        <h2 className={s.sectionTitle}>4. Absence of Guarantees</h2>
        <p className={s.text}>ITAfx Education states unambiguously:</p>
        <ul className={s.list}>
          <li className={s.listItem}>We guarantee no financial result, return, profit, or income</li>
          <li className={s.listItem}>We do not promise that our materials will lead to successful market participation</li>
          <li className={s.listItem}>We do not promise financial independence, income substitution, or lifestyle change</li>
          <li className={s.listItem}>We do not issue purchase, sale, or hold recommendations</li>
          <li className={s.listItem}>We do not distribute trade signals or investment tips</li>
          <li className={s.listItem}>We do not offer funded trading accounts or external capital</li>
        </ul>
        <p className={s.text}>
          Our sole commitment is providing access to the study material described in the programme you purchase.
        </p>

        <h2 className={s.sectionTitle}>5. Historical Performance</h2>
        <p className={s.text}>
          <strong>Past outcomes — ours or anyone else&#39;s — do not predict future outcomes.</strong> Any examples, case studies, or historical references within our materials serve a teaching function and must not be interpreted as performance indicators.
        </p>

        <h2 className={s.sectionTitle}>6. Simulated Environments</h2>
        <p className={s.text}>
          The curriculum includes exercises conducted in simulated (demo) environments using virtual funds. These exist solely for educational reinforcement.
        </p>
        <div className={s.highlight}>
          <p><strong>Demo results bear no relation to live market outcomes.</strong> Simulated environments omit real-world factors such as capital at risk, psychological pressure, execution latency, slippage, liquidity constraints, and the emotional weight of real financial decisions.</p>
        </div>

        <h2 className={s.sectionTitle}>7. Personal Accountability</h2>
        <p className={s.text}>
          Every individual is exclusively responsible for their own financial choices. Should you choose to participate in financial markets after studying with us, you do so entirely at your own risk. We strongly advise:
        </p>
        <ul className={s.list}>
          <li className={s.listItem}>Consulting a licensed financial professional before any financial commitment</li>
          <li className={s.listItem}>Never deploying capital you cannot afford to lose</li>
          <li className={s.listItem}>Never treating educational content as a replacement for professional counsel</li>
          <li className={s.listItem}>Understanding the specific regulations and risks applicable in your jurisdiction</li>
        </ul>

        <h2 className={s.sectionTitle}>8. Audience Limitations</h2>
        <p className={s.text}>Content is restricted to adults aged 18 and above. Our services are not suitable for:</p>
        <ul className={s.list}>
          <li className={s.listItem}>Individuals under 18</li>
          <li className={s.listItem}>Persons experiencing financial hardship</li>
          <li className={s.listItem}>Those with gambling dependencies or compulsive monetary behavior</li>
          <li className={s.listItem}>Anyone seeking a rapid means of earning money or replacing employment income</li>
        </ul>

        <h2 className={s.sectionTitle}>9. Regulatory Position</h2>
        <p className={s.text}>
          ITAfx Education does not perform any activity requiring financial regulatory authorization. We provide educational services only — no portfolio management, no securities distribution, no investment advisory.
        </p>

        <h2 className={s.sectionTitle}>10. Entity Information</h2>
        <div className={s.contactBlock}>
          <p><strong>Institutional Trading Academy Ltd (ITAfx)</strong></p>
          <p>Company Number: 2025-00535</p>
          <p>Registered Address: Offices of ACE Corporate Services, Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia</p>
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
