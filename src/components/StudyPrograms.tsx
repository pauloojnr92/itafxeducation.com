import Link from "next/link";
import s from "./StudyPrograms.module.css";

const TIERS = [
  {
    slug: "foundation",
    tier: "Foundation",
    category: "Study Track",
    cost: 100,
    was: null as number | null,
    save: null as number | null,
    spotlight: false,
    specs: ["4 modules", "20 hours", "Recorded only", "Read-only", "6 months", "Completion"],
    pace: "~4 weeks",
  },
  {
    slug: "analyst",
    tier: "Analyst",
    category: "Study Track",
    cost: 300,
    was: null,
    save: null,
    spotlight: false,
    specs: ["8 modules", "60 hours", "Monthly", "Discord access", "12 months", "Completion"],
    pace: "~10 weeks",
  },
  {
    slug: "practitioner",
    tier: "Practitioner",
    category: "Study Track",
    cost: 500,
    was: 667,
    save: 25,
    spotlight: true,
    specs: ["12 modules", "120 hours", "Weekly", "Discord access", "Lifetime", "Completion + review"],
    pace: "~16 weeks",
  },
  {
    slug: "master",
    tier: "Master",
    category: "Full Curriculum",
    cost: 800,
    was: null,
    save: null,
    spotlight: false,
    specs: ["16 modules", "220 hours", "Weekly + workshops", "Private channel", "Lifetime", "Master + letter"],
    pace: "~24 weeks",
  },
];

const DIMENSIONS = [
  "Modules",
  "Hours of content",
  "Live Q&A",
  "Cohort access",
  "Access period",
  "Certificate",
];

export function StudyPrograms() {
  return (
    <section className={s.section}>
      <div className={s.inner}>
        <div className={s.head}>
          <h2 className={s.heading}>
            Select your <span className={s.accent}>study program</span>.
          </h2>
          <p className={s.desc}>
            Self-directed educational tracks. No funded accounts, no trade signals, no guarantees of any outcome. Study material only.
          </p>
        </div>

        <hr className={s.rule} />

        <div className={s.grid}>
          {/* Dimension labels */}
          <div className={s.dimCol}>
            {DIMENSIONS.map((d) => (
              <div key={d} className={s.dimLabel}>{d}</div>
            ))}
          </div>

          {/* Tier cards */}
          {TIERS.map((t) => (
            <div key={t.slug} className={s.tierWrap}>
              <div className={t.spotlight ? s.tierSpotlight : s.tier}>
                {t.save && <div className={s.saveBadge}>-{t.save}%</div>}
                <div className={s.tierName}>{t.tier}</div>
                <div className={s.tierCost}>${t.cost}</div>
                <div className={s.tierCat}>{t.category}</div>
                <div className={s.specs}>
                  {t.specs.map((v, i) => (
                    <div key={i} className={s.specVal}>{v}</div>
                  ))}
                </div>
                <div className={s.tierFooter}>
                  {t.was ? (
                    <div className={s.priceTag}>
                      ${t.cost} <s className={s.oldPrice}>${t.was}</s>
                    </div>
                  ) : (
                    <div className={s.priceFlat}>${t.cost}</div>
                  )}
                  <Link
                    href={`/checkout?plan=${t.slug}`}
                    className={t.spotlight ? s.ctaHighlight : s.cta}
                  >
                    Enroll Now
                  </Link>
                </div>
              </div>
              <div className={s.paceCard}>
                <strong>{t.pace}</strong>
                <span>Avg. study time</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
