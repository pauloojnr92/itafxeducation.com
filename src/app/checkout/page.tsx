"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import s from "./page.module.css";

export default function CheckoutWrapper() {
  return (
    <Suspense fallback={<div className={s.shell} style={{ minHeight: "100vh" }} />}>
      <CheckoutFlow />
    </Suspense>
  );
}

const PROGRAMS: Record<string, Program> = {
  foundation: { name: "Foundation", tag: "Study Track", cost: 100, was: null, savePct: null, spotlight: false, perks: ["4 modules", "20 hours", "Recorded only", "6 months"] },
  analyst: { name: "Analyst", tag: "Study Track", cost: 300, was: null, savePct: null, spotlight: false, perks: ["8 modules", "60 hours", "Monthly Q&A", "12 months"] },
  practitioner: { name: "Practitioner", tag: "Study Track", cost: 500, was: 667, savePct: 25, spotlight: true, perks: ["12 modules", "120 hours", "Weekly Q&A", "Lifetime access"] },
  master: { name: "Master", tag: "Full Curriculum", cost: 800, was: null, savePct: null, spotlight: false, perks: ["16 modules", "220 hours", "Workshops", "Lifetime access"] },
};

const COUPONS: Record<string, Coupon> = {
  STUDENT10: { kind: "percent", amt: 10, label: "Student 10%" },
  WELCOME50: { kind: "fixed", amt: 50, label: "Welcome $50" },
  EARLYBIRD: { kind: "percent", amt: 15, label: "Early bird 15%" },
};

const REGIONS = [
  { v: "", l: "Select country..." },
  { v: "BR", l: "Brazil" },
  { v: "AR", l: "Argentina" },
  { v: "PT", l: "Portugal" },
  { v: "ES", l: "Spain" },
  { v: "US", l: "United States" },
  { v: "GB", l: "United Kingdom" },
  { v: "MX", l: "Mexico" },
  { v: "CO", l: "Colombia" },
  { v: "CL", l: "Chile" },
  { v: "OTHER", l: "Other" },
];

type Program = { name: string; tag: string; cost: number; was: number | null; savePct: number | null; spotlight: boolean; perks: string[] };
type Coupon = { kind: "percent" | "fixed"; amt: number; label: string };

function isEmailOk(v: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

function luhn(num: string) {
  const d = num.replace(/\s/g, "");
  if (!/^\d{12,19}$/.test(d)) return false;
  let sum = 0, alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = parseInt(d[i], 10);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
}

function cardBrand(num: string): string | null {
  const d = num.replace(/\s/g, "");
  if (/^4/.test(d)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(d)) return "mastercard";
  if (/^3[47]/.test(d)) return "amex";
  return null;
}

function isExpiryOk(v: string) {
  const m = v.match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m) return false;
  const mo = parseInt(m[1], 10), yr = parseInt(m[2], 10) + 2000;
  if (mo < 1 || mo > 12) return false;
  return new Date(yr, mo, 0, 23, 59, 59) >= new Date();
}

function fmtCard(raw: string, brand: string | null) {
  const v = raw.replace(/\D/g, "").slice(0, 19);
  if (brand === "amex") return v.replace(/^(\d{0,4})(\d{0,6})(\d{0,5}).*$/, (_, a, b, c) => [a, b, c].filter(Boolean).join(" "));
  return v.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function fmtExpiry(raw: string) {
  const v = raw.replace(/\D/g, "").slice(0, 4);
  return v.length >= 3 ? v.slice(0, 2) + " / " + v.slice(2) : v;
}

function genOrderId() {
  return `ITAFX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function LockSvg({ sz = 14 }: { sz?: number }) {
  return <svg width={sz} height={sz} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>;
}
function NextArrow() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}
function PrevArrow() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>;
}

function CheckoutFlow() {
  const params = useSearchParams();
  const init = params.get("plan");
  const [key, setKey] = useState(PROGRAMS[init ?? ""] ? init! : "practitioner");
  const prog = PROGRAMS[key];

  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const [email, setEmail] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [region, setRegion] = useState("");
  const [phone, setPhone] = useState("");

  const [cardNum, setCardNum] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardHolder, setCardHolder] = useState("");

  const [ageOk, setAgeOk] = useState(false);
  const [riskOk, setRiskOk] = useState(false);
  const [termsOk, setTermsOk] = useState(false);

  const [errs, setErrs] = useState<Record<string, boolean>>({});
  const [cErrs, setCErrs] = useState<Record<string, boolean>>({});

  const [couponCode, setCouponCode] = useState("");
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; txt: string } | null>(null);

  const [orderId, setOrderId] = useState("");

  const brand = useMemo(() => cardBrand(cardNum), [cardNum]);

  const totals = useMemo(() => {
    const base = prog.was ?? prog.cost;
    const launch = prog.was ? prog.was - prog.cost : 0;
    let running = prog.cost;
    let couponAmt = 0;
    if (coupon) {
      couponAmt = coupon.kind === "percent" ? running * (coupon.amt / 100) : coupon.amt;
      couponAmt = Math.min(couponAmt, running);
      running -= couponAmt;
    }
    return { base, launch, couponAmt, total: Math.max(0, running) };
  }, [prog, coupon]);

  const clr = useCallback((f: string) => setErrs(p => ({ ...p, [f]: false })), []);

  function validate(n: number) {
    const e: Record<string, boolean> = {};
    if (n === 1) {
      if (!isEmailOk(email)) e.email = true;
      if (first.trim().length < 2) e.first = true;
      if (last.trim().length < 2) e.last = true;
      if (!region) e.region = true;
    }
    if (n === 2) {
      if (!luhn(cardNum)) e.cardNum = true;
      if (!isExpiryOk(cardExp)) e.cardExp = true;
      if (cardCvc.replace(/\D/g, "").length !== (brand === "amex" ? 4 : 3)) e.cardCvc = true;
      if (cardHolder.trim().length < 2) e.cardHolder = true;
    }
    if (n === 3) {
      const ce: Record<string, boolean> = {};
      if (!ageOk) ce.age = true;
      if (!riskOk) ce.risk = true;
      if (!termsOk) ce.terms = true;
      setCErrs(ce);
      if (Object.keys(ce).length) { setErrs(e); return false; }
    }
    setErrs(e);
    return !Object.keys(e).length;
  }

  function go(n: number) { setStep(n); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function next(t: number) { if (validate(t - 1)) go(t); }

  function applyCoupon() {
    const c = couponCode.trim().toUpperCase();
    if (!c) { setCouponMsg(null); return; }
    if (COUPONS[c]) {
      setCoupon(COUPONS[c]);
      setCouponMsg({ ok: true, txt: `"${c}" applied — ${COUPONS[c].label}.` });
    } else {
      setCoupon(null);
      setCouponMsg({ ok: false, txt: "Invalid code. Try STUDENT10, WELCOME50 or EARLYBIRD." });
    }
  }

  async function submit() {
    if (!validate(3)) return;
    setBusy(true);
    await new Promise(r => setTimeout(r, 1800));
    setOrderId(genOrderId());
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const regionLabel = REGIONS.find(r => r.v === region)?.l ?? "";
  const tail4 = cardNum.replace(/\s/g, "").slice(-4);

  if (done) {
    return (
      <div className={s.shell}>
        <TopBar />
        <main className={s.body}>
          <div className={s.wrap}>
            <div className={s.successBox}>
              <div className={s.successCircle}>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
              </div>
              <h2 className={s.successH}>Payment confirmed</h2>
              <p className={s.successP}>Your access link was sent to <strong>{email}</strong>. Check your inbox (and spam) within the next few minutes.</p>
              <div className={s.orderCard}>
                <span className={s.orderLabel}>Order ID</span>
                <span className={s.orderVal}>{orderId}</span>
              </div>
              <div className={s.nextSteps}>
                <div className={s.nextStep}><strong>1. Check email</strong>Login credentials and access link.</div>
                <div className={s.nextStep}><strong>2. Onboarding</strong>Start with Module A: Market Foundations.</div>
                <div className={s.nextStep}><strong>3. Read risks</strong>Required reading before any practice.</div>
              </div>
            </div>
          </div>
        </main>
        <BottomBar />
      </div>
    );
  }

  return (
    <div className={s.shell}>
      <TopBar />
      <main className={s.body}>
        <div className={s.wrap}>
          <div className={s.layout}>
            <div className={s.formSide}>
              {/* Progress */}
              <div className={s.progress}>
                {["Contact", "Payment", "Review"].map((label, i) => {
                  const n = i + 1;
                  return (
                    <span key={n} style={{ display: "contents" }}>
                      <div className={`${s.pip} ${step === n ? s.pipActive : ""} ${step > n ? s.pipDone : ""}`}>
                        <span className={s.pipNum}>{step > n ? "✓" : n}</span>
                        <span className={s.pipLabel}>{label}</span>
                      </div>
                      {i < 2 && <div className={s.pipLine} />}
                    </span>
                  );
                })}
              </div>

              {/* STEP 1 */}
              <div className={step === 1 ? s.panelOn : s.panelOff}>
                <h2 className={s.stepH}>Your information</h2>
                <p className={s.stepSub}>We&#39;ll send your access credentials to this email.</p>

                <div className={s.rowFull}>
                  <div className={s.fg}>
                    <label htmlFor="email">Email <span className={s.req}>*</span></label>
                    <input id="email" type="email" className={errs.email ? s.inputBad : s.input} placeholder="you@example.com" autoComplete="email" value={email} onChange={e => { setEmail(e.target.value); clr("email"); }} disabled={busy} />
                    <span className={errs.email ? s.errOn : s.errOff}>Enter a valid email address.</span>
                  </div>
                </div>
                <div className={s.row}>
                  <div className={s.fg}>
                    <label htmlFor="first">First name <span className={s.req}>*</span></label>
                    <input id="first" type="text" className={errs.first ? s.inputBad : s.input} placeholder="Maria" autoComplete="given-name" value={first} onChange={e => { setFirst(e.target.value); clr("first"); }} disabled={busy} />
                    <span className={errs.first ? s.errOn : s.errOff}>Enter your first name.</span>
                  </div>
                  <div className={s.fg}>
                    <label htmlFor="last">Last name <span className={s.req}>*</span></label>
                    <input id="last" type="text" className={errs.last ? s.inputBad : s.input} placeholder="Silva" autoComplete="family-name" value={last} onChange={e => { setLast(e.target.value); clr("last"); }} disabled={busy} />
                    <span className={errs.last ? s.errOn : s.errOff}>Enter your last name.</span>
                  </div>
                </div>
                <div className={s.row}>
                  <div className={s.fg}>
                    <label htmlFor="region">Country <span className={s.req}>*</span></label>
                    <select id="region" className={errs.region ? s.inputBad : s.input} value={region} onChange={e => { setRegion(e.target.value); clr("region"); }} disabled={busy}>
                      {REGIONS.map(r => <option key={r.v} value={r.v}>{r.l}</option>)}
                    </select>
                    <span className={errs.region ? s.errOn : s.errOff}>Select your country.</span>
                  </div>
                  <div className={s.fg}>
                    <label htmlFor="phone">Phone <span style={{ color: "var(--txt-faint)", fontSize: 11 }}>(optional)</span></label>
                    <input id="phone" type="tel" className={s.input} placeholder="+55 11 99999-9999" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} disabled={busy} />
                  </div>
                </div>
                <div className={s.actions}>
                  <span />
                  <button type="button" className={s.btnMain} onClick={() => next(2)}><span>Continue to payment</span><NextArrow /></button>
                </div>
              </div>

              {/* STEP 2 */}
              <div className={step === 2 ? s.panelOn : s.panelOff}>
                <h2 className={s.stepH}>Payment method</h2>
                <p className={s.stepSub}>All transactions are encrypted.</p>

                <div className={s.methods}>
                  <div className={s.methodOn}>
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
                    Card
                  </div>
                  <div className={s.methodOff} onClick={() => alert("PIX will be available soon.")}>
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 12l10 10 10-10z" /><path d="M8 12l4-4 4 4-4 4z" /></svg>
                    PIX
                  </div>
                  <div className={s.methodOff} onClick={() => alert("Bank transfer will be available soon.")}>
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" /></svg>
                    Bank
                  </div>
                </div>

                <div className={s.rowFull}>
                  <div className={s.fg}>
                    <label htmlFor="cardNum">Card number <span className={s.req}>*</span></label>
                    <div className={s.cardWrap}>
                      <input id="cardNum" type="text" className={errs.cardNum ? s.inputBad : s.input} placeholder="1234 1234 1234 1234" inputMode="numeric" autoComplete="cc-number" maxLength={23} value={cardNum} onChange={e => { const r = e.target.value.replace(/\D/g, "").slice(0, 19); setCardNum(fmtCard(r, cardBrand(r))); clr("cardNum"); }} disabled={busy} />
                      {brand && <span className={`${s.brandTag} ${brand === "visa" ? s.brandVisa : brand === "mastercard" ? s.brandMc : s.brandAmex}`}>{brand}</span>}
                    </div>
                    <span className={errs.cardNum ? s.errOn : s.errOff}>Enter a valid card number.</span>
                  </div>
                </div>
                <div className={s.row}>
                  <div className={s.fg}>
                    <label htmlFor="cardExp">Expiration <span className={s.req}>*</span></label>
                    <input id="cardExp" type="text" className={errs.cardExp ? s.inputBad : s.input} placeholder="MM / YY" inputMode="numeric" autoComplete="cc-exp" maxLength={7} value={cardExp} onChange={e => { setCardExp(fmtExpiry(e.target.value)); clr("cardExp"); }} disabled={busy} />
                    <span className={errs.cardExp ? s.errOn : s.errOff}>Invalid or expired date.</span>
                  </div>
                  <div className={s.fg}>
                    <label htmlFor="cardCvc">CVC <span className={s.req}>*</span></label>
                    <input id="cardCvc" type="text" className={errs.cardCvc ? s.inputBad : s.input} placeholder="CVC" inputMode="numeric" autoComplete="cc-csc" maxLength={4} value={cardCvc} onChange={e => { setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4)); clr("cardCvc"); }} disabled={busy} />
                    <span className={errs.cardCvc ? s.errOn : s.errOff}>Invalid CVC.</span>
                  </div>
                </div>
                <div className={s.rowFull}>
                  <div className={s.fg}>
                    <label htmlFor="cardHolder">Name on card <span className={s.req}>*</span></label>
                    <input id="cardHolder" type="text" className={errs.cardHolder ? s.inputBad : s.input} placeholder="MARIA SILVA" autoComplete="cc-name" value={cardHolder} onChange={e => { setCardHolder(e.target.value); clr("cardHolder"); }} disabled={busy} />
                    <span className={errs.cardHolder ? s.errOn : s.errOff}>Enter the name on the card.</span>
                  </div>
                </div>
                <div className={s.actions}>
                  <button type="button" className={s.btnGhost} onClick={() => go(1)}><PrevArrow /> Back</button>
                  <button type="button" className={s.btnMain} onClick={() => next(3)}><span>Review order</span><NextArrow /></button>
                </div>
              </div>

              {/* STEP 3 */}
              <div className={step === 3 ? s.panelOn : s.panelOff}>
                <h2 className={s.stepH}>Review and confirm</h2>
                <p className={s.stepSub}>Verify the details before finalizing your enrollment.</p>

                <div className={s.reviewCard}>
                  <h4 className={s.reviewHead}>Contact <button type="button" className={s.editLink} onClick={() => go(1)}>Edit</button></h4>
                  <div className={s.reviewRow}><span>Name</span><strong>{first} {last}</strong></div>
                  <div className={s.reviewRow}><span>Email</span><strong>{email}</strong></div>
                  <div className={s.reviewRow}><span>Country</span><strong>{regionLabel}</strong></div>
                </div>

                <div className={s.reviewCard}>
                  <h4 className={s.reviewHead}>Payment <button type="button" className={s.editLink} onClick={() => go(2)}>Edit</button></h4>
                  <div className={s.reviewRow}><span>Method</span><strong>{(brand ?? "card").toUpperCase()} &bull;&bull;&bull;&bull; {tail4}</strong></div>
                  <div className={s.reviewRow}><span>Expires</span><strong>{cardExp}</strong></div>
                </div>

                <div className={s.consents}>
                  <label className={cErrs.age ? s.consentBad : s.consent}>
                    <input type="checkbox" checked={ageOk} onChange={e => { setAgeOk(e.target.checked); setCErrs(p => ({ ...p, age: false })); }} />
                    <span>I confirm I am <strong>18 years of age or older</strong> and understand all content is educational — not investment advice.</span>
                  </label>
                  <label className={cErrs.risk ? s.consentBad : s.consent}>
                    <input type="checkbox" checked={riskOk} onChange={e => { setRiskOk(e.target.checked); setCErrs(p => ({ ...p, risk: false })); }} />
                    <span>I have read the <Link href="/risk">Risk Disclosure</Link> and understand that markets carry significant risk of loss, including total loss of capital.</span>
                  </label>
                  <label className={cErrs.terms ? s.consentBad : s.consent}>
                    <input type="checkbox" checked={termsOk} onChange={e => { setTermsOk(e.target.checked); setCErrs(p => ({ ...p, terms: false })); }} />
                    <span>I accept the <Link href="/terms">Terms of Use</Link>, <Link href="/privacy">Privacy Policy</Link>, and <Link href="/refund">Refund Policy</Link> (14-day guarantee).</span>
                  </label>
                </div>

                <div className={s.actions}>
                  <button type="button" className={s.btnGhost} onClick={() => go(2)}><PrevArrow /> Back</button>
                  <button type="button" className={s.btnHighlight} onClick={submit} disabled={busy}>
                    <span className={busy ? s.spinOn : s.spinOff} />
                    <LockSvg />
                    <span className={busy ? s.dimLabel : ""}>Pay ${totals.total.toFixed(2)}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* SIDEBAR */}
            <aside className={s.sidebar}>
              <div className={s.sideHead}>
                <h3>Order summary</h3>
                <span className={s.sideCount}>1 item</span>
              </div>

              <div className={prog.spotlight ? s.progCardHL : s.progCard}>
                <div className={s.progTop}>
                  <div>
                    <div className={s.progName}>{prog.name}</div>
                    <div className={s.progTag}>{prog.tag}</div>
                  </div>
                  <div className={s.progCost}>
                    {prog.was && <span className={s.progWas}>${prog.was}</span>}
                    <span>${prog.cost}</span>
                  </div>
                </div>
                <div className={s.progPerks}>
                  {prog.perks.map(p => <span key={p}>{p}</span>)}
                </div>
                <Link href="/#plans" className={s.changeProg}>Change program</Link>
              </div>

              <div className={s.couponRow}>
                <input type="text" className={s.couponInput} placeholder="PROMO CODE" maxLength={20} value={couponCode} onChange={e => setCouponCode(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); applyCoupon(); } }} />
                <button type="button" className={s.couponBtn} onClick={applyCoupon}>Apply</button>
              </div>
              {couponMsg && <div className={couponMsg.ok ? s.couponOk : s.couponBad}>{couponMsg.txt}</div>}

              <div className={s.totals}>
                <div className={s.tRow}><span>Subtotal</span><span>${totals.base.toFixed(2)}</span></div>
                {totals.launch > 0 && <div className={s.tRowGreen}><span>Launch discount (-{prog.savePct}%)</span><span>&minus;${totals.launch.toFixed(2)}</span></div>}
                {coupon && totals.couponAmt > 0 && <div className={s.tRowGreen}><span>{coupon.label}</span><span>&minus;${totals.couponAmt.toFixed(2)}</span></div>}
                <div className={s.tRow}><span>Tax</span><span>$0.00</span></div>
                <div className={s.tRowTotal}><span>Total</span><span><small>USD</small>${totals.total.toFixed(2)}</span></div>
              </div>

              <div className={s.trust}>
                <div className={s.trustItem}><LockSvg /> 256-bit SSL encryption</div>
                <div className={s.trustItem}>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0z" /><path d="M9 12l2 2 4-4" /></svg>
                  14-day money back guarantee
                </div>
                <div className={s.trustItem}>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l9 4v6c0 5-3.5 9.5-9 10-5.5-.5-9-5-9-10V6l9-4z" /></svg>
                  Educational content only &middot; 18+
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <BottomBar />
    </div>
  );
}

function TopBar() {
  return (
    <header className={s.topbar}>
      <div className={s.topInner}>
        <Link href="/" className={s.logo}><span className={s.logoIcon} />ITAfx Education</Link>
        <span className={s.secureBadge}><LockSvg /> Secure checkout</span>
      </div>
    </header>
  );
}

function BottomBar() {
  return (
    <footer className={s.bottom}>
      <Link href="#contact">Help</Link> &middot; <Link href="/refund">Refund policy</Link> &middot; <Link href="/terms">Terms</Link> &middot; <Link href="/privacy">Privacy</Link>
      <div style={{ marginTop: 8 }}>&copy; 2026 ITAfx Education &middot; Educational content only &middot; Trading carries real risk of loss.</div>
    </footer>
  );
}
