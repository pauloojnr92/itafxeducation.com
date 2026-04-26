import Link from "next/link";
import type { Metadata } from "next";
import s from "../legal.module.css";

export const metadata: Metadata = {
  title: "Refund Policy | ITAfx Education",
  description: "14-day satisfaction guarantee for ITAfx Education programs. Refund procedure and applicable conditions.",
};

export default function RefundPage() {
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
        <h1 className={s.title}>Refund Policy</h1>
        <p className={s.intro}>
          Your confidence matters to us. If an ITAfx Education program does not meet your expectations, we provide a simple and transparent refund process. Please review this policy before purchasing.
        </p>

        <h2 className={s.sectionTitle}>1. 14-Day Satisfaction Guarantee</h2>
        <p className={s.text}>
          Every program purchase is covered by a <strong>14-day satisfaction guarantee</strong>. If you are dissatisfied for any reason, request a complete refund within <strong>14 calendar days</strong> of the original purchase date.
        </p>
        <div className={s.highlight}>
          <p><strong>The 14-day window begins on the purchase date</strong>, not when you first open the material. Requests received after the window closes will not be processed.</p>
        </div>

        <h2 className={s.sectionTitle}>2. Refund Procedure</h2>
        <p className={s.text}>To initiate a refund:</p>
        <ul className={s.list}>
          <li className={s.listItem}>Email <a href="mailto:support@itafxeducation.com" style={{ color: "var(--highlight)" }}>support@itafxeducation.com</a> with the subject &quot;Refund Request&quot;</li>
          <li className={s.listItem}>Include your full name, purchase email address, and Order ID</li>
          <li className={s.listItem}>Optionally describe why you are requesting the refund (helps us improve)</li>
        </ul>
        <p className={s.text}>
          We acknowledge requests within <strong>2 business days</strong> and complete the refund within <strong>5 to 10 business days</strong>. Funds are returned to the original payment method.
        </p>

        <h2 className={s.sectionTitle}>3. Conditions</h2>
        <ul className={s.list}>
          <li className={s.listItem}>The request must arrive within 14 calendar days of purchase</li>
          <li className={s.listItem}>One refund per customer per program</li>
          <li className={s.listItem}>Refunds are issued to the original payment method exclusively</li>
          <li className={s.listItem}>Programme access and related materials are revoked upon refund</li>
          <li className={s.listItem}>Discount codes or promotional pricing do not alter the refund amount — you receive the sum you actually paid</li>
        </ul>

        <h2 className={s.sectionTitle}>4. Non-Refundable Scenarios</h2>
        <ul className={s.list}>
          <li className={s.listItem}>Requests submitted after the 14-day window</li>
          <li className={s.listItem}>Accounts suspended or terminated for violating our Terms of Use</li>
          <li className={s.listItem}>Purchases made with fraudulent payment methods</li>
        </ul>

        <h2 className={s.sectionTitle}>5. Chargebacks</h2>
        <p className={s.text}>
          We encourage direct communication before filing a chargeback with your bank or card issuer. We resolve issues quickly. A chargeback filed without prior contact may lead to account suspension and delays.
        </p>

        <h2 className={s.sectionTitle}>6. Contact</h2>
        <div className={s.contactBlock}>
          <p><strong>Institutional Trading Academy Ltd (ITAfx)</strong></p>
          <p>Email: <a href="mailto:support@itafxeducation.com">support@itafxeducation.com</a></p>
          <p>Rodney Court Building, Ground Floor, Rodney Bay, Gros Islet, Saint Lucia</p>
          <p>Response time: within 2 business days</p>
        </div>
      </main>

      <footer className={s.footer}>
        <Link href="/terms">Terms</Link> &middot; <Link href="/privacy">Privacy</Link> &middot; <Link href="/cookies">Cookies</Link> &middot; <Link href="/refund">Refund</Link> &middot; <Link href="/risk">Risk Disclosure</Link>
        <div style={{ marginTop: 8 }}>&copy; 2026 ITAfx Education. Study material only.</div>
      </footer>
    </div>
  );
}
