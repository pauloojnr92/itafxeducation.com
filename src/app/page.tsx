"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { StudyPrograms } from "@/components/StudyPrograms";
import s from "./page.module.css";

const CURRICULUM = [
  {
    id: "A",
    heading: "Market Foundations",
    body: "Structure and participants of global financial markets. Asset classes, economic cycles, central bank mechanics, and the forces behind price movement.",
  },
  {
    id: "B",
    heading: "Technical Chart Analysis",
    body: "Reading price charts with rigour: candlestick formations, trend identification, Dow Theory, support/resistance mapping, and volume interpretation.",
  },
  {
    id: "C",
    heading: "Risk and Position Theory",
    body: "Concepts of exposure management, drawdown modelling, theoretical position sizing, and why preserving capital is the first lesson, not the last.",
  },
  {
    id: "D",
    heading: "Behavioral Finance",
    body: "Cognitive bias recognition, emotional regulation, decision-making under uncertainty, and the neuroscience of loss aversion. Theory grounded in peer-reviewed research.",
  },
  {
    id: "E",
    heading: "Charting Tools Workshop",
    body: "Navigation of widely-used charting platforms: layout configuration, indicator overlays, timeframe selection, and best practices for demo-environment analysis.",
  },
  {
    id: "F",
    heading: "Simulated Practice Lab",
    body: "Controlled exercises using virtual funds exclusively. Designed for concept reinforcement, not profit generation. Lab outcomes do not reflect live market reality.",
  },
];

const PRINCIPLES = [
  {
    label: "Academic foundation",
    detail:
      "Every module draws from peer-reviewed literature in market microstructure, statistics, and behavioral economics. We teach frameworks, not formulas for wealth.",
  },
  {
    label: "Risk-first pedagogy",
    detail:
      "Loss is the opening chapter, not a footnote. Students confront the statistical reality — most retail participants do not achieve consistent positive outcomes — before any technique is introduced.",
  },
  {
    label: "Zero outcome promises",
    detail:
      "We guarantee access to study material. Nothing more. No return projections, no income claims, no lifestyle marketing. If that sounds insufficient, this program is not for you.",
  },
  {
    label: "Discipline over excitement",
    detail:
      "Our culture rewards journaling, critical reading, patience, and systematic review. We deliberately exclude language designed to create urgency or excitement about markets.",
  },
];

const SUITABLE = [
  "Adults 18 or older with genuine intellectual interest in how financial markets operate.",
  "Students of economics, finance, or statistics who want structured supplementary material.",
  "Professionals seeking a deeper understanding of chart-based analysis and risk concepts.",
  "Anyone approaching markets as a subject of study, not as a path to quick income.",
];

const NOT_SUITABLE = [
  "Seeks rapid income generation, lifestyle upgrades, or financial shortcuts.",
  "Expects trade signals, portfolio recommendations, or managed capital.",
  "Is unwilling to accept that markets carry real, significant risk of monetary loss.",
  "Wants funded trading accounts, proprietary capital, or third-party financing.",
  "Is under 18 years of age or currently experiencing financial hardship.",
];

const QUESTIONS = [
  {
    q: "Will this program help me make money?",
    a: "We cannot make that claim, and neither should anyone in the education space. Markets carry real risk. Most retail participants lose money. Our role is to teach analysis frameworks — any financial outcome that follows is entirely your own responsibility and is not something we can predict or influence.",
  },
  {
    q: "Do you manage money, offer funded accounts, or place trades on my behalf?",
    a: "Absolutely not. We are an education provider. We do not manage portfolios, provide capital to students, intermediate any transaction, or maintain any relationship with a broker on your behalf.",
  },
  {
    q: "Does your program include trade signals or buy/sell alerts?",
    a: "No. Every chart example and case study exists purely for teaching purposes. Nothing in our material should be interpreted as a recommendation to execute any specific trade.",
  },
  {
    q: "What is the age requirement?",
    a: "You must be at least 18 years old with no exceptions. This content is inappropriate for minors under any circumstance.",
  },
  {
    q: "Is ITAfx regulated by a financial authority?",
    a: "ITAfx Education does not engage in any activity requiring authorization from a securities regulator. We provide educational material. We do not offer advisory, brokerage, or asset management services.",
  },
  {
    q: "Should I study here if I need to replace my current income?",
    a: "No. Building a financial plan around expected trading returns is dangerous and something we actively discourage. If income replacement is your primary goal, this program is unlikely to be the right fit.",
  },
];

export default function HomePage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const fd = new FormData(formRef.current!);
    setSending(true);
    setSendErr(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("fname"),
          email: fd.get("femail"),
          topic: fd.get("ftopic"),
          message: fd.get("fmsg"),
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setSendErr(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={s.root}>
      {/* NOTICE BAR */}
      <div className={s.noticeBar}>
        <span className={s.noticeBadge}>18+ Only</span>
        <span className={s.noticeMsg}>This website contains educational material only</span>
        <Link href="/risk" className={s.noticeLink}>
          Read full risk disclosure &rarr;
        </Link>
      </div>

      {/* NAVIGATION */}
      <nav className={s.nav}>
        <div className={s.navInner}>
          <Link href="/" className={s.brand}>
            <span className={s.brandIcon} />
            ITAfx <span className={s.brandSuffix}>Education</span>
          </Link>
          <ul className={s.menu}>
            <li><a href="#learn">Learn</a></li>
            <li><a href="#approach">Approach</a></li>
            <li><a href="#audience">Audience</a></li>
            <li><a href="#plans">Plans</a></li>
            <li><a href="#questions">FAQ</a></li>
          </ul>
          <div className={s.navActions}>
            <a href="#contact" className={s.navContact}>Get in Touch</a>
            <a href="#plans" className={s.navCta}>View Programs</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className={s.hero} id="home">
        <div className={s.heroInner}>
          <div className={s.heroContent}>
            <p className={s.heroBadge}>Institutional Trading Academy &middot; Financial Education</p>
            <h1 className={s.heroHeading}>
              Understanding Markets Through <em className={s.em}>Education</em>, Not Guesswork.
            </h1>
            <p className={s.heroDesc}>
              A structured, risk-aware curriculum in financial market analysis.
              No shortcuts. No signals. No promises of result.
            </p>
            <div className={s.heroBtns}>
              <a href="#learn" className={s.btnSolid}>Explore the Curriculum</a>
              <a href="#risk-section" className={s.btnGhost}>Understand the Risks</a>
            </div>
          </div>
          <div className={s.heroAside}>
            <div className={s.heroStat}>
              <strong>120+</strong>
              <span>Hours of content</span>
            </div>
            <div className={s.heroStat}>
              <strong>14</strong>
              <span>Study modules</span>
            </div>
            <div className={s.heroStat}>
              <strong>18+</strong>
              <span>Age requirement</span>
            </div>
            <div className={s.heroStat}>
              <strong>EN</strong>
              <span>English language</span>
            </div>
          </div>
        </div>
      </header>

      {/* RISK WARNING */}
      <section className={s.riskWarning} id="risk-section">
        <div className={s.riskInner}>
          <h2 className={s.riskHeading}>
            Before You Begin: An Honest Conversation About Risk
          </h2>
          <div className={s.riskBody}>
            <p>
              Participation in financial markets — including foreign exchange, equities, derivatives, and other instruments — involves <strong>substantial risk of financial loss</strong>. In certain leveraged products, losses may exceed the initial amount committed.
            </p>
            <p>
              Regulatory data from authorities in multiple jurisdictions consistently shows that <strong>the majority of retail market participants lose money</strong>. No educational program, analytical method, indicator system, or mentorship eliminates this statistical reality.
            </p>
            <p>
              Everything provided by ITAfx Education is <strong>strictly educational</strong>. It does not constitute financial advice, a securities recommendation, or an offer of any kind. Each individual bears full responsibility for their own financial decisions and should, where appropriate, seek guidance from a licensed professional in their jurisdiction.
            </p>
            <p>
              <strong>Historical results — ours or anyone else&#39;s — are not predictive of future outcomes.</strong> Demo environment exercises do not replicate real market conditions, including execution risk, liquidity constraints, and the psychological pressure of real capital at stake.
            </p>
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section className={s.learn} id="learn">
        <div className={s.wrap}>
          <div className={s.sectionTop}>
            <span className={s.tag}>Curriculum</span>
            <h2 className={s.heading2}>
              Six areas of study, <em className={s.em}>one goal</em>: depth of understanding.
            </h2>
            <p className={s.subtext}>
              Our syllabus follows a progressive learning path combining theory, case analysis, and controlled exercises. No module involves live capital, client funds, or outcome guarantees.
            </p>
          </div>
          <div className={s.currGrid}>
            {CURRICULUM.map((item) => (
              <article key={item.id} className={s.currCard}>
                <span className={s.currId}>{item.id}</span>
                <h3 className={s.currTitle}>{item.heading}</h3>
                <p className={s.currText}>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className={s.approach} id="approach">
        <div className={s.wrap}>
          <div className={s.sectionTop}>
            <span className={s.tag}>Our Approach</span>
            <h2 className={s.heading2}>
              Built on <em className={s.em}>knowledge</em>, not hype.
            </h2>
            <p className={s.subtext}>
              Our teaching philosophy centres on intellectual honesty. The objective is informed understanding of financial markets — not the sale of dreams.
            </p>
          </div>
          <div className={s.principleList}>
            {PRINCIPLES.map((p, i) => (
              <div key={i} className={s.principleItem}>
                <div className={s.principleNum}>{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h4 className={s.principleLabel}>{p.label}</h4>
                  <p className={s.principleDetail}>{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className={s.audience} id="audience">
        <div className={s.wrap}>
          <div className={s.sectionTop}>
            <span className={s.tag}>Who This Is For</span>
            <h2 className={s.heading2}>
              Clear about who we <em className={s.em}>serve</em> — and who we don&#39;t.
            </h2>
          </div>
          <div className={s.audienceCols}>
            <div className={s.audienceYes}>
              <h4 className={s.audienceColHead}>Suitable candidates:</h4>
              <ul className={s.audienceList}>
                {SUITABLE.map((t) => (
                  <li key={t} className={s.audienceItemYes}>{t}</li>
                ))}
              </ul>
            </div>
            <div className={s.audienceNo}>
              <h4 className={s.audienceColHead}>This program is NOT for anyone who:</h4>
              <ul className={s.audienceList}>
                {NOT_SUITABLE.map((t) => (
                  <li key={t} className={s.audienceItemNo}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <div id="plans">
        <StudyPrograms />
      </div>

      {/* FAQ */}
      <section className={s.faqSection} id="questions">
        <div className={s.wrap}>
          <div className={s.sectionTopCenter}>
            <span className={s.tag}>Common Questions</span>
            <h2 className={s.heading2}>
              Straightforward questions deserve <em className={s.em}>straightforward</em> answers.
            </h2>
          </div>
          <div className={s.faqGrid}>
            {QUESTIONS.map((item) => (
              <details key={item.q} className={s.faqItem}>
                <summary className={s.faqQ}>{item.q}</summary>
                <p className={s.faqA}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className={s.contactSection} id="contact">
        <div className={s.wrap}>
          <div className={s.contactLayout}>
            <div className={s.contactInfo}>
              <span className={s.tag}>Get in Touch</span>
              <h3 className={s.contactHeading}>Have questions about the curriculum?</h3>
              <p className={s.contactDesc}>
                If you have reviewed the disclosures above, acknowledge the educational nature of our content, confirm you are at least 18, and wish to learn more about our programs, please complete this form. We respond within three working days.
              </p>
              <p className={s.contactDesc}>
                <strong>Security notice.</strong> We will never request banking credentials, card numbers, passwords, or payments through unofficial channels. Report any suspicious contact claiming to represent ITAfx.
              </p>
            </div>
            <form className={s.contactForm} onSubmit={onSubmit} ref={formRef}>
              {sent ? (
                <div className={s.contactDone}>
                  <h4>Message received.</h4>
                  <p>Our team will reply within three working days.</p>
                </div>
              ) : (
                <>
                  <div className={s.field}>
                    <label htmlFor="fname">Full name</label>
                    <input type="text" id="fname" name="fname" required autoComplete="name" />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="femail">Email address</label>
                    <input type="email" id="femail" name="femail" required autoComplete="email" />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="ftopic">Topic</label>
                    <select id="ftopic" name="ftopic" required defaultValue="">
                      <option value="" disabled>Choose a topic...</option>
                      <option>Program information</option>
                      <option>Academic questions</option>
                      <option>Media inquiries</option>
                      <option>Other educational matter</option>
                    </select>
                  </div>
                  <div className={s.field}>
                    <label htmlFor="fmsg">Your message</label>
                    <textarea id="fmsg" name="fmsg" required rows={4} />
                  </div>
                  <label className={s.check}>
                    <input type="checkbox" required />
                    <span>I confirm I am 18 years of age or older and understand that all content is educational — not investment advice.</span>
                  </label>
                  <label className={s.check}>
                    <input type="checkbox" required />
                    <span>I have reviewed and accept the <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Use</Link>.</span>
                  </label>
                  {sendErr && <p style={{ color: "#ef4444", fontSize: 13 }}>Something went wrong. Please email support@itafxeducation.com directly.</p>}
                  <button type="submit" className={s.submitBtn} disabled={sending}>{sending ? "Sending..." : "Send Message"}</button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={s.footer}>
        <div className={s.wrap}>
          <div className={s.footerTop}>
            <div className={s.footerBrand}>
              <Link href="/" className={s.brand}>
                <span className={s.brandIcon} />
                ITAfx <span className={s.brandSuffix}>Education</span>
              </Link>
              <p className={s.footerAbout}>
                An educational institution focused on financial market analysis, risk awareness, and behavioral finance. Study material only — no advisory services.
              </p>
            </div>
            <div className={s.footerCol}>
              <h5>Site</h5>
              <a href="#learn">Curriculum</a>
              <a href="#approach">Approach</a>
              <a href="#audience">Audience</a>
              <a href="#plans">Programs</a>
              <a href="#contact">Contact</a>
            </div>
            <div className={s.footerCol}>
              <h5>Legal</h5>
              <Link href="/terms">Terms of Use</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/cookies">Cookie Policy</Link>
              <Link href="/refund">Refund Policy</Link>
              <Link href="/risk">Risk Disclosure</Link>
            </div>
            <div className={s.footerCol}>
              <h5>Transparency</h5>
              <Link href="/risk">Full Disclaimer</Link>
              <a href="#contact">Contact Us</a>
              <a href="mailto:support@itafxeducation.com">support@itafxeducation.com</a>
            </div>
          </div>

          <div className={s.legalBlock}>
            <h6>Regulatory and Risk Statement</h6>
            <p>
              <strong>Service description.</strong> ITAfx Education provides study programs and informational resources about financial market analysis. This is our sole activity. We are not a broker, dealer, distributor, adviser, analyst, or any entity requiring authorization from a securities regulator.
            </p>
            <p>
              <strong>No advisory role.</strong> Nothing published on this website or contained in our materials constitutes a recommendation, solicitation, offer, or any form of financial advice. All content serves a didactic purpose. Each individual is solely responsible for their financial choices and should consult appropriately licensed professionals where warranted.
            </p>
            <p>
              <strong>Market risk.</strong> Financial market participation involves substantial risk of monetary loss, potentially exceeding the initial capital deployed in leveraged instruments. Historical performance, whether attributable to us or to others, does not predict future results. Simulated trading exercises do not replicate real market conditions. Most individuals who actively trade markets do not achieve sustained positive outcomes.
            </p>
            <p>
              <strong>Data handling.</strong> Personal data processing follows applicable data protection law. Consult our Privacy Policy for information on data collection practices, usage, retention, and your rights as a data subject.
            </p>
            <p>
              <strong>Audience.</strong> All content is restricted to individuals aged 18 and above. This material is not appropriate for those experiencing financial vulnerability, gambling dependency, or compulsive monetary behavior.
            </p>
            <p>
              <strong>Entity.</strong> Institutional Trading Academy Ltd (ITAfx), a limited liability company registered under the laws of Saint Lucia, company number 2025-00535, with registered offices at ACE Corporate Services, Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia.
            </p>
          </div>

          <div className={s.footerBottom}>
            <span>&copy; 2026 ITAfx Education. All rights reserved.</span>
            <span>Company 2025-00535 &middot; Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
