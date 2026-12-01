import type { Metadata } from "next";
import Link from "next/link";
import Chrome, { Breadcrumbs, TrialCard, breadcrumbSchema } from "../Chrome";
import { ACCENT, CARD, HAIRLINE, INK, MUTED, etUrl, SHARE_IMAGES } from "../theme";
import { SWINGS, CATEGORIES, fmtRatio, fmtSeconds, type Category, type Swing } from "../data/tempo-data";
import { TRIAL_DAYS } from "../data/pricing";
import { description } from "../../seo";

/* "Golf tempo by club", "putting tempo" and "chipping tempo" are searched, and the
 * pages that answer them repeat 3:1 for the full swing and 2:1 for the short game
 * without measuring anything. This page computes both from the hand-timed library,
 * so every number on it updates when the library does. The finding it leads with
 * (the downswing barely changes from driver to putter; the backswing does) comes
 * straight out of the averages below. */

const PATH = "/tempo-by-club";
const TITLE = "Golf Tempo by Club: Driver, Irons, Wedges, Putter";
const DESCRIPTION = description(
  "Average tempo ratio, backswing time and downswing time by club, from tour swings hand-timed frame by frame: driver, irons, short game and putting.",
);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: etUrl(PATH) },
  openGraph: { images: SHARE_IMAGES, title: TITLE, description: DESCRIPTION, url: etUrl(PATH), type: "article" },
  twitter: { card: "summary_large_image", images: SHARE_IMAGES, title: TITLE, description: DESCRIPTION },
};

const TRAIL = [{ name: "Elite Tempo", href: "/" }, { name: "Tempo by club" }];

type Row = { category: Category; swings: Swing[]; ratio: number; back: number; down: number; total: number };

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

const ROWS: Row[] = CATEGORIES.map((category) => {
  const swings = SWINGS.filter((s) => s.category === category);
  return {
    category,
    swings,
    ratio: mean(swings.map((s) => s.ratio)),
    back: mean(swings.map((s) => s.back)),
    down: mean(swings.map((s) => s.down)),
    total: mean(swings.map((s) => s.total)),
  };
}).filter((r) => r.swings.length > 0);

const byCat = (c: Category) => ROWS.find((r) => r.category === c)!;
const FULL = byCat("Off the tee");
const PUTT = byCat("Putting");
const SHORT = byCat("Short game");
const r2 = (n: number) => `${n.toFixed(2)}:1`;

const FAQS = [
  {
    q: "Is golf tempo the same for every club?",
    a: `No. In our library the driver averages ${r2(FULL.ratio)} and the putter ${r2(PUTT.ratio)}. The downswing time barely changes, about ${fmtSeconds(FULL.down)} with the driver and ${fmtSeconds(PUTT.down)} with the putter, while the backswing time gets shorter on shorter shots, so the ratio drops.`,
  },
  {
    q: "What is a good putting tempo?",
    a: `The ${PUTT.swings.length} tour putts we timed run from ${r2(Math.min(...PUTT.swings.map((s) => s.ratio)))} to ${r2(Math.max(...PUTT.swings.map((s) => s.ratio)))}, an average of ${r2(PUTT.ratio)}, with a total stroke of about ${fmtSeconds(PUTT.total)}. A stroke you can repeat matters more than matching a number.`,
  },
  {
    q: "What tempo should I use for chips and pitches?",
    a: `Our short game swings average ${r2(SHORT.ratio)}, close to the 2:1 that coaches teach, with a backswing time of about ${fmtSeconds(SHORT.back)} and a downswing time of about ${fmtSeconds(SHORT.down)}.`,
  },
  {
    q: "Is 3:1 the right tempo for the driver?",
    a: `It is close to the average: our tour drivers average ${r2(FULL.ratio)}. But the individual swings run from ${r2(Math.min(...FULL.swings.map((s) => s.ratio)))} to ${r2(Math.max(...FULL.swings.map((s) => s.ratio)))}, so 3:1 is an average of very different swings, not a target every player hits.`,
  },
];

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `https://elitetempo.app${PATH}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      url: `https://elitetempo.app${PATH}`,
      publisher: { "@type": "Organization", name: "Elite Prep Inc", url: "https://www.eliteprep.app" },
    },
    {
      "@type": "FAQPage",
      "@id": `https://elitetempo.app${PATH}#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    breadcrumbSchema(TRAIL),
  ],
};

const H2 = "text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.02em]";
const P = "mt-4 text-[17px] leading-[1.55]";
const LINK = "font-semibold underline decoration-1 underline-offset-4 hover:opacity-70";

/* Backswing and downswing drawn to the same time scale, one bar per club group, so
   the finding is visible: the gold part (downswing) stays the same width. */
function Bars() {
  const max = Math.max(...ROWS.map((r) => r.total));
  return (
    <div className="mt-7 flex flex-col gap-6 rounded-2xl p-6 sm:p-8" style={{ background: CARD }}>
      {ROWS.map((r) => (
        <div key={r.category}>
          <div className="flex justify-between text-[15px]" style={{ color: INK }}>
            <span className="font-semibold">{r.category}</span>
            <span>{r2(r.ratio)}</span>
          </div>
          <div className="mt-2 flex h-3 overflow-hidden rounded-full" style={{ width: `${(r.total / max) * 100}%` }} aria-hidden>
            <span style={{ width: `${(r.back / r.total) * 100}%`, background: HAIRLINE }} />
            <span style={{ width: `${(r.down / r.total) * 100}%`, background: ACCENT }} />
          </div>
          <p className="mt-2 text-[14px]" style={{ color: MUTED }}>
            Backswing {fmtSeconds(r.back)}, downswing {fmtSeconds(r.down)}, {r.swings.length} swings
          </p>
        </div>
      ))}
    </div>
  );
}

export default function TempoByClub() {
  return (
    <Chrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />

      <article className="mx-auto max-w-3xl px-5 pt-10 sm:pt-16">
        <Breadcrumbs trail={TRAIL} />

        <h1 className="mt-6 text-[clamp(34px,5vw,52px)] font-semibold leading-[1.05] tracking-[-0.03em]" style={{ color: INK, textWrap: "balance" }}>
          Golf tempo by club
        </h1>

        <p className="mt-6 text-[19px] leading-[1.5]" style={{ color: MUTED }}>
          We timed {SWINGS.length} tour swings frame by frame, from the driver to the
          putter. The downswing time stays close to {fmtSeconds(FULL.down)} with every
          club. What changes is the backswing time, which is why the tempo ratio drops
          from about {r2(FULL.ratio)} with the driver to about {r2(PUTT.ratio)} on the
          green.
        </p>

        <section className="mt-12">
          <h2 className={H2} style={{ color: INK }}>
            The averages
          </h2>
          <p className={P} style={{ color: MUTED }}>
            The gray part of each bar is the backswing time and the gold part is the
            downswing time, drawn to the same scale.
          </p>
          <Bars />
        </section>

        {ROWS.map((r) => (
          <section key={r.category} className="mt-14">
            <h2 className={H2} style={{ color: INK }}>
              {r.category}
            </h2>
            <div className="mt-5" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
              {[...r.swings]
                .sort((a, b) => b.ratio - a.ratio)
                .map((s) => (
                  <Link
                    key={s.slug}
                    href={`/tempo/${s.slug}`}
                    className="flex items-center justify-between gap-4 py-3 text-[16px] no-underline hover:opacity-70"
                    style={{ borderBottom: `1px solid ${HAIRLINE}`, color: INK }}
                  >
                    <span>
                      {s.player}, {s.year} {s.clubLabel.toLowerCase()}
                    </span>
                    <span style={{ color: MUTED }}>
                      {fmtSeconds(s.back)} / {fmtSeconds(s.down)} · <strong style={{ color: INK }}>{fmtRatio(s)}</strong>
                    </span>
                  </Link>
                ))}
            </div>
          </section>
        ))}

        <section className="mt-14">
          <h2 className={H2} style={{ color: INK }}>
            How we got these numbers
          </h2>
          <p className={P} style={{ color: MUTED }}>
            Each swing is marked at takeaway, the top and impact on normal-speed
            tournament footage, and the four numbers come from those three marks. The
            method and its limits are on{" "}
            <Link href="/how-we-time-swings" className={LINK} style={{ color: INK }}>
              how we time swings
            </Link>
            , and every swing with its raw marks is in the{" "}
            <Link href="/tempos" className={LINK} style={{ color: INK }}>
              tempo library
            </Link>
            .
          </p>
        </section>

        <section className="mt-14">
          <h2 className={H2} style={{ color: INK }}>
            Common questions
          </h2>
          <div className="mt-6" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group" style={{ borderBottom: `1px solid ${HAIRLINE}` }}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 marker:content-none">
                  <span className="text-base font-semibold" style={{ color: INK }}>
                    {q}
                  </span>
                  <span className="shrink-0 text-2xl font-light leading-none" style={{ color: ACCENT }} aria-hidden>
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">&#8722;</span>
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-[16px] leading-[1.55]" style={{ color: MUTED }}>
                  {a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <TrialCard title={<>Time your own clubs.</>}>
          Free for {TRIAL_DAYS} days. Film a driver, an iron and a putt, and see your
          backswing time, downswing time and tempo ratio for each.
        </TrialCard>
      </article>
    </Chrome>
  );
}
