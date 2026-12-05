import type { Metadata } from "next";
import { HomeImage } from "@/components/home/HomeImage";
import { FinalCtaButton, HeroHeading, HeroRight, HomeProvider, StickyBar } from "@/components/home/HomeClient";
import { CallLink, FaqList, FlagBand } from "@/components/home/HomeStatic";
import { HomeTracking } from "@/components/home/HomeTracking";
import { preload } from "react-dom";
import { JsonLd } from "@/components/site/JsonLd";
import { faqPageSchema } from "@/lib/faq-schema";
import { COMPLIANCE, FAQ, FAQ_LIVE, FINAL_CTA, HERO, HOW, LOOK_INSIDE, PHONE, TRUST } from "@/lib/home-content";
import { Landmark, FileText, ShieldCheck, Vault } from "lucide-react";
import { pageMeta } from "@/lib/site";
import { ScenarioCalculator } from "@/components/home/ScenarioCalculator";
import "./home.css";

export const metadata: Metadata = pageMeta({
  title: "Free Gold & Silver IRA Handbook",
  description:
    "Get the free Gold and Silver IRA handbook. Learn how a direct transfer works and what it costs, then talk to a real specialist. No pressure, no obligation.",
  path: "/",
});

function Check() {
  return (
    <svg className="hp-tick" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function Stars({ size = 28 }: { size?: number }) {
  return (
    <span className="hp-stars" role="img" aria-label="Five stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9Z" />
        </svg>
      ))}
    </span>
  );
}

export default function HomePage() {
  // Above-the-fold fonts: fetched with the HTML instead of after the stylesheet is parsed.
  preload("/fonts/home/fraunces-600-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/home/inter-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  // Hero flag (the LCP image): one preload per art direction, the same AVIF the <picture> below will pick.
  preload("/images/home/flag-d-1100.avif", { as: "image", type: "image/avif", imageSrcSet: "/images/home/flag-d-1100.avif 1100w, /images/home/flag-d-1920.avif 1920w", imageSizes: "100vw", fetchPriority: "high", media: "(min-width: 860px)" });
  preload("/images/home/flag-m-440.avif", { as: "image", type: "image/avif", imageSrcSet: "/images/home/flag-m-440.avif 440w, /images/home/flag-m-880.avif 880w", imageSizes: "100vw", fetchPriority: "high", media: "(max-width: 859px)" });
  return (
    <div className="hp">
      <JsonLd data={faqPageSchema(FAQ_LIVE)} />
      <HomeTracking />
      <HomeProvider>
        {/* ----------------------------- hero ----------------------------- */}
        <section className="hp-hero hp-hero-flag" aria-labelledby="hp-title">
          <div className="hp-bg" aria-hidden="true">
            <picture>
              <source media="(min-width: 860px)" type="image/avif" srcSet="/images/home/flag-d-1100.avif 1100w, /images/home/flag-d-1920.avif 1920w" sizes="100vw" />
              <source media="(min-width: 860px)" type="image/webp" srcSet="/images/home/flag-d-1100.webp 1100w, /images/home/flag-d-1920.webp 1920w" sizes="100vw" />
              <source type="image/avif" srcSet="/images/home/flag-m-440.avif 440w, /images/home/flag-m-880.avif 880w" sizes="100vw" />
              <source type="image/webp" srcSet="/images/home/flag-m-440.webp 440w, /images/home/flag-m-880.webp 880w" sizes="100vw" />
              <img src="/images/home/flag-m-880.webp" width={440} height={569} alt="" decoding="async" fetchPriority="high" />
            </picture>
          </div>
          <div className="hp-wrap hp-hero-grid">
            <div className="hp-hero-text">
              <p className="hp-pill">{HERO.pill}</p>
              <div id="hp-title">
                <HeroHeading />
              </div>
              <p className="hp-sub">
                <span className="hp-sub-desk">
                  {HERO.subLead}
                  <strong>{HERO.subBold}</strong>
                </span>
                <strong className="hp-sub-mob">{HERO.subMobile}</strong>
              </p>
              <ul className="hp-checks hp-below">
                {HERO.checks.map((c) => (
                  <li key={c}>
                    <Check />
                    {c}
                  </li>
                ))}
              </ul>
              <div className="hp-proof hp-below">
                <Stars />
                <span className="hp-dealer">
                  <ShieldCheck aria-hidden="true" size={18} />
                  {HERO.dealer}
                </span>
              </div>
            </div>

            <div className="hp-hero-form">
              <HeroRight />
              <div className="hp-mob-below">
                <div className="hp-proof">
                  <Stars size={22} />
                  <span className="hp-dealer">
                    <ShieldCheck aria-hidden="true" size={18} />
                    {HERO.dealer}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------- trust strip ---------------------------- */}
        <section className="hp-trust" aria-label="Why people trust Anchor">
          <div className="hp-wrap hp-trust-grid">
            {TRUST.map((t, i) => {
              const Icon = [ShieldCheck, Landmark, Vault, FileText][i];
              return (
              <div key={t.title} className="hp-trust-item">
                <Icon className="hp-trust-ic" aria-hidden="true" size={26} strokeWidth={1.6} />
                <div>
                  <p className="hp-trust-t">{t.title}</p>
                  <p className="hp-trust-s">{t.sub}</p>
                </div>
              </div>
              );
            })}
          </div>
        </section>

        {/* ---------------------------- look inside ---------------------------- */}
        <section className="hp-sec hp-light">
          <div className="hp-wrap">
            <h2 className="hp-h2">{LOOK_INSIDE.heading}</h2>
            <ul className="hp-inside">
              {LOOK_INSIDE.items.map((it) => (
                <li key={it.name}>
                  <HomeImage name={it.name} widths={it.widths} w={it.w} h={it.h} alt={it.alt} sizes="(max-width: 859px) 280px, 290px" />
                  <p>{it.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------ how it works ------------------------------ */}
        <section className="hp-sec hp-dark hp-flag-band">
          <FlagBand />
          <div className="hp-wrap">
            <h2 className="hp-h2 hp-h2-dark">{HOW.heading}</h2>
            <ol className="hp-how">
              {HOW.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="hp-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------------------- scenario calculator ---------------------------- */}
        <section className="hp-sec hp-light">
          <div className="hp-wrap hp-narrow">
            <ScenarioCalculator />
          </div>
        </section>

        {/* --------------------------- costs, roles, risks --------------------------- */}
        <section className="hp-sec hp-light">
          <div className="hp-wrap hp-narrow">
            <h2 className="hp-h2">Costs, roles, and risks</h2>
            <p className="hp-calc-p">
              Every quote shows three numbers in writing before you decide: the spot price, the
              all-in price you pay, and the difference as a percentage (the premium). The dealer
              premium is capped at 15% over spot, all in. IRA rollovers typically start at
              $25,000; physical silver delivered to your door starts at $10,000.
            </p>
            <div className="hp-edu">
              <div>
                <h3>Costs</h3>
                <p>
                  Custodian (American Estate &amp; Trust): $50 account setup, then $200 per year
                  for administration and IRS reporting. Storage and insurance (IDS of Delaware):
                  $12 per month ($144 per year), usually based on the value of the metal. Dealer
                  premium: quoted in writing before you commit, capped at 15% over spot.
                </p>
              </div>
              <div>
                <h3>Who does what</h3>
                <p>
                  Anchor Silver Capital (dealer) sources the metal and quotes the price in
                  writing. American Estate &amp; Trust (custodian) holds the account, processes
                  instructions, and files IRS reporting. IDS of Delaware (depository) receives,
                  verifies, stores, and insures the metal. All three are independent companies;
                  none is owned or controlled by another.
                </p>
              </div>
              <div>
                <h3>Risks</h3>
                <p>
                  Gold and silver prices move up and down, sometimes sharply, and metals pay no
                  interest or dividends — you can lose value. Metal inside an IRA cannot be kept
                  at home; it is held by the custodian at an approved depository. Tax treatment
                  depends on your situation: confirm it with a qualified tax professional before
                  moving retirement funds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------- FAQ ---------------------------------- */}
        <section className="hp-sec hp-light">
          <div className="hp-wrap hp-narrow">
            <h2 className="hp-h2">{FAQ.heading}</h2>
            <FaqList />
          </div>
        </section>

        {/* -------------------------------- final CTA -------------------------------- */}
        <section className="hp-sec hp-dark hp-final hp-flag-band" aria-labelledby="hp-final-h">
          <FlagBand />
          <div className="hp-wrap hp-final-grid">
            <HomeImage className="hp-final-cover" name="handbook-cover" widths={[320, 640]} w={1200} h={1552} alt="Cover of The Precious Metals IRA Handbook" sizes="(max-width: 859px) 180px, 240px" />
            <div>
              <h2 id="hp-final-h" className="hp-h2 hp-h2-dark hp-final-h">
                {FINAL_CTA.line1}
                <br />
                <span className="hp-nowrap">{FINAL_CTA.line2}</span>
              </h2>
              <FinalCtaButton />
              <p className="hp-final-call">
                Prefer to talk? <CallLink location="final" className="hp-tel">{PHONE.display}</CallLink>
              </p>
            </div>
          </div>
        </section>

        {/* -------------------------------- compliance -------------------------------- */}
        <section className="hp-legal" aria-label="Important information">
          <div className="hp-wrap hp-narrow">
            <p>{COMPLIANCE}</p>
          </div>
        </section>

        <StickyBar />
      </HomeProvider>
    </div>
  );
}
