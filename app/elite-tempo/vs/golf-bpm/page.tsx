import type { Metadata } from "next";
import Link from "next/link";
import Chrome, { Breadcrumbs, TrialCard, breadcrumbSchema } from "../../Chrome";
import { ACCENT, CARD, HAIRLINE, INK, MUTED, etUrl, SHARE_IMAGES } from "../../theme";
import { SWINGS, fmtRatio } from "../../data/tempo-data";
import { PRICE_MONTHLY, PRICE_YEARLY, TRIAL_DAYS } from "../../data/pricing";
import { description } from "../../../seo";


/* "Golf BPM vs Tour Tempo" and "Tour Tempo alternatives" are pages Golf BPM wrote
 * about itself, and they describe Elite Tempo with an old price and rating. This is
 * our side, kept fair: Golf BPM is a well-rated app that does one thing well. Facts
 * about Golf BPM come from its App Store listing as of 2026-11-30. */

const PATH = "/vs/golf-bpm";
const TITLE = "Elite Tempo vs Golf BPM: Which Tempo App Fits You";
const DESCRIPTION = description(
  "Golf BPM plays music at your swing's beats per minute. Elite Tempo times your own swing and your pre-shot routine from video. How they differ.",
);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: etUrl(PATH) },
  openGraph: { images: SHARE_IMAGES, title: TITLE, description: DESCRIPTION, url: etUrl(PATH), type: "article" },
  twitter: { card: "summary_large_image", images: SHARE_IMAGES, title: TITLE, description: DESCRIPTION },
};

const TRAIL = [
  { name: "Elite Tempo", href: "/" },
  { name: "Compare", href: "/vs" },
  { name: "vs Golf BPM" },
];

const FAQS = [
  {
    q: "What is the difference between Elite Tempo and Golf BPM?",
    a: `Golf BPM plays music and voice prompts at a beats per minute you choose, with settings for the driver, mid irons, chipping and putting. Elite Tempo measures your own swing from video, giving you your backswing time, downswing time, total swing duration and tempo ratio, and plays that timing back. It also has ${SWINGS.length} tour swings timed by hand and times your pre-shot routine step by step.`,
  },
  {
    q: "Can Golf BPM measure my swing?",
    a: "Golf BPM is built around practicing to music at a set tempo. Elite Tempo is built around measuring: you film a swing, mark takeaway, top and impact frame by frame, and get your four numbers.",
  },
  {
    q: "How much do they cost?",
    a: `Elite Tempo is free to download with a ${TRIAL_DAYS}-day free trial, then ${PRICE_MONTHLY} a month or ${PRICE_YEARLY} a year in the US. Golf BPM's listing shows a 7-day trial, monthly plans, $39.99 a year and a $49.99 lifetime unlock (as of November 2026).`,
  },
  {
    q: "Can I use both?",
    a: "Yes. Some golfers like practicing to music, and Elite Tempo adds your own swing's numbers, tour swings to compare against, and timing for your pre-shot routine.",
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

function Column({
  name,
  summary,
  points,
  highlight,
}: {
  name: string;
  summary: string;
  points: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className="flex h-full flex-col rounded-2xl p-6"
      style={{ background: CARD, border: `1px solid ${highlight ? ACCENT : HAIRLINE}` }}
    >
      <h3 className="text-lg font-semibold" style={{ color: INK }}>
        {name}
      </h3>
      <p className="mt-2 text-[16px] leading-[1.55]" style={{ color: MUTED }}>
        {summary}
      </p>
      <ul className="mt-5 flex flex-col gap-2.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-sm" style={{ color: MUTED }}>
            <span className="mt-0.5 font-semibold" style={{ color: ACCENT }} aria-hidden>
              ·
            </span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function VsGolfBpm() {
  const fastest = [...SWINGS].sort((a, b) => a.ratio - b.ratio)[0];
  const slowest = [...SWINGS].sort((a, b) => b.ratio - a.ratio)[0];
  return (
    <Chrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />
      <article className="mx-auto max-w-3xl px-5 pt-10 sm:pt-16">
        <Breadcrumbs trail={TRAIL} />
        <h1 className="mt-6 text-[clamp(34px,5vw,52px)] font-semibold leading-[1.05] tracking-[-0.03em]" style={{ color: INK, textWrap: "balance" }}>
          Elite Tempo vs Golf BPM
        </h1>
        <p className="mt-6 text-[19px] leading-[1.5]" style={{ color: MUTED }}>
          Golf BPM is a practice app built on music: you choose a tempo in beats per
          minute and swing along to songs and voice prompts. Elite Tempo measures the
          timing of your own swing from video, compares it with tour swings, and times
          your pre-shot routine.
        </p>

        <h2 className="mt-12 text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.02em]" style={{ color: INK }}>
          Side by side
        </h2>
        <section className="mt-5 grid gap-4 sm:grid-cols-2">
          <Column
            name="Golf BPM"
            summary="Music and voice prompts at a tempo you choose."
            points={[
              "Songs and voice prompts set to a beats per minute",
              "Settings for driver, mid irons, chipping and putting",
              "7-day trial, then monthly, yearly or lifetime plans",
            ]}
          />
          <Column
            name="Elite Tempo"
            summary="Your swing's timing, tour swings, and your routine."
            highlight
            points={[
              "Your backswing time, downswing time, total swing duration and tempo ratio from your own video",
              `${SWINGS.length} tour swings timed frame by frame, ${fmtRatio(fastest)} to ${fmtRatio(slowest)}`,
              "Practice to tones set by your own best swing or a tour player's",
              "Your pre-shot routine timed step by step, with a voice guide built from your own steps",
            ]}
          />
        </section>

        <section className="mt-14">
          <h2 className="text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.02em]" style={{ color: INK }}>
            Which one suits you
          </h2>
          <div className="mt-6 flex flex-col gap-5">
            <div>
              <h3 className="text-base font-semibold" style={{ color: INK }}>
                Pick Golf BPM if
              </h3>
              <p className="mt-2 text-[17px] leading-[1.55]" style={{ color: MUTED }}>
                you like practicing to music and want a steady beat to swing along to.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold" style={{ color: INK }}>
                Pick Elite Tempo if
              </h3>
              <p className="mt-2 text-[17px] leading-[1.55]" style={{ color: MUTED }}>
                you want to know the timing of your own swing, capture the timing of
                your best shots so you can repeat it, compare it with a tour
                player&apos;s, and practice your pre-shot routine. See{" "}
                <Link href="/tempo-by-club" className="font-semibold underline decoration-1 underline-offset-4 hover:opacity-70" style={{ color: INK }}>
                  tempo by club
                </Link>{" "}
                for what the tour numbers look like.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.02em]" style={{ color: INK }}>
            Common questions
          </h2>
          <div className="mt-6" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group" style={{ borderBottom: `1px solid ${HAIRLINE}` }}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 marker:content-none">
                  <span className="text-base font-semibold" style={{ color: INK }}>{q}</span>
                  <span className="shrink-0 text-2xl font-light leading-none" style={{ color: ACCENT }} aria-hidden>
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">&#8722;</span>
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-[16px] leading-[1.55]" style={{ color: MUTED }}>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <TrialCard title={<>Measure your own swing.</>}>
          Free for {TRIAL_DAYS} days. Film your best swing and get your four numbers.
        </TrialCard>
      </article>
    </Chrome>
  );
}
