import type { Metadata } from "next";
import Link from "next/link";
import Chrome, { Breadcrumbs, TrialCard, breadcrumbSchema } from "../Chrome";
import { ACCENT, CARD, HAIRLINE, INK, MUTED, etUrl, SHARE_IMAGES } from "../theme";
import { TRIAL_DAYS } from "../data/pricing";
import { description } from "../../seo";

/* "How long should a pre-shot routine be" and "pre-shot routine timer" are real
 * searches with no app answering them: the results are coaching articles that say
 * "keep it consistent" without a way to measure it. Timing the routine is half of
 * what Elite Tempo does, so this page answers the question and shows the method. */

const PATH = "/pre-shot-routine";
const TITLE = "How Long Should a Pre-Shot Routine Be? Time Yours";
const DESCRIPTION = description(
  "The USGA and The R&A recommend 40 seconds per stroke. Time each step of your pre-shot routine from video and see which steps change from shot to shot.",
);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: etUrl(PATH) },
  openGraph: { images: SHARE_IMAGES, title: TITLE, description: DESCRIPTION, url: etUrl(PATH), type: "article" },
  twitter: { card: "summary_large_image", images: SHARE_IMAGES, title: TITLE, description: DESCRIPTION },
};

const TRAIL = [{ name: "Elite Tempo", href: "/" }, { name: "Pre-shot routine" }];

const FAQS = [
  {
    q: "How long should a pre-shot routine take?",
    a: "The USGA and The R&A recommend that a player make a stroke within 40 seconds once it is their turn, so the whole routine fits inside that. Within that limit, the right length is the one you can repeat. A routine that takes 25 seconds on the range and 38 seconds on the 18th tee has changed, and that change is what to watch.",
  },
  {
    q: "Why does pre-shot routine timing matter?",
    a: "Under pressure, most players speed up or slow down without noticing. Timing the routine shows which steps changed, such as a longer read or extra practice swings, so you can rehearse the same routine until it holds up in competition.",
  },
  {
    q: "How do you time a pre-shot routine?",
    a: "Film your routine from behind, from the moment you start your read until the club moves away from the ball. In Elite Tempo you name each step, such as the read, the practice swing and the walk-in, and the app times every step and the total.",
  },
  {
    q: "Can a consistent routine help pace of play?",
    a: "It can. Once you know how long your routine takes, you can repeat it instead of adding steps on hard shots, and the app shows when a routine goes past the 40 seconds the USGA and The R&A recommend.",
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
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    breadcrumbSchema(TRAIL),
  ],
};

/* An example routine, laid out as the app lays one out: named steps on one line,
   each as long as it takes. Illustrative, and labeled as such. */
const EXAMPLE = [
  { step: "Read the shot", s: 8 },
  { step: "Pick a target", s: 4 },
  { step: "Practice swing", s: 5 },
  { step: "Walk in", s: 4 },
  { step: "Set up and look", s: 4 },
];

function RoutineBar() {
  const total = EXAMPLE.reduce((n, x) => n + x.s, 0);
  return (
    <div className="mt-7 rounded-2xl p-6 sm:p-8" style={{ background: CARD }}>
      <p className="text-[13px] font-medium" style={{ color: MUTED }}>
        An example driver routine, {total} seconds
      </p>
      <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full" aria-hidden>
        {EXAMPLE.map((x, i) => (
          <span
            key={x.step}
            style={{
              width: `${(x.s / total) * 100}%`,
              background: ACCENT,
              opacity: 1 - i * 0.15,
              borderRight: i < EXAMPLE.length - 1 ? `2px solid ${CARD}` : undefined,
            }}
          />
        ))}
      </div>
      <ul className="mt-5 grid gap-2">
        {EXAMPLE.map((x) => (
          <li key={x.step} className="flex justify-between text-[16px]" style={{ color: INK }}>
            <span>{x.step}</span>
            <span style={{ color: MUTED }}>{x.s}s</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const H2 = "text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.02em]";
const P = "mt-4 text-[17px] leading-[1.55]";

export default function PreShotRoutine() {
  return (
    <Chrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />

      <article className="mx-auto max-w-3xl px-5 pt-10 sm:pt-16">
        <Breadcrumbs trail={TRAIL} />

        <h1
          className="mt-6 text-[clamp(34px,5vw,52px)] font-semibold leading-[1.05] tracking-[-0.03em]"
          style={{ color: INK, textWrap: "balance" }}
        >
          How long should a pre-shot routine be?
        </h1>

        <p className="mt-6 text-[19px] leading-[1.5]" style={{ color: MUTED }}>
          The USGA and The R&amp;A recommend making each stroke within 40 seconds, so
          the whole routine fits inside that. Within that limit, the right length is
          the one you can repeat on every shot, in practice and in competition.
        </p>

        <section className="mt-12">
          <h2 className={H2} style={{ color: INK }}>
            Time each step, not just the total
          </h2>
          <p className={P} style={{ color: MUTED }}>
            A total time tells you that your routine changed, and the steps tell you
            where. In Elite Tempo you film your routine, name each step, and the app
            times every step and the total, so you can see whether the read got longer
            or a practice swing was added when the shot got harder.
          </p>
          <RoutineBar />
        </section>

        <section className="mt-14">
          <h2 className={H2} style={{ color: INK }}>
            Practice the routine you already have
          </h2>
          <p className={P} style={{ color: MUTED }}>
            The app builds a voice guide from your own routine&apos;s steps and their
            times. On the range it calls out each step as you go, like having a
            practice coach in your ear, so you can rehearse your routine until you have
            it down. When you step onto the course, you are repeating a routine you
            have practiced hundreds of times.
          </p>
          <p className={P} style={{ color: MUTED }}>
            Knowing how long your routine takes also helps your pace of play, because
            you repeat it instead of adding to it, and the app shows when a routine goes
            past the recommended 40 seconds.
          </p>
        </section>

        <section className="mt-14">
          <h2 className={H2} style={{ color: INK }}>
            Then time the swing at the end of it
          </h2>
          <p className={P} style={{ color: MUTED }}>
            The same app measures your backswing time, downswing time, total swing
            duration and tempo ratio from a normal-speed video, and lets you compare
            your swing against{" "}
            <Link href="/tempos" className="font-semibold underline decoration-1 underline-offset-4 hover:opacity-70" style={{ color: INK }}>
              tour swings we timed frame by frame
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

        <TrialCard title={<>Time your routine.</>}>
          Free for {TRIAL_DAYS} days. Film one routine, name its steps and see how long
          each one takes.
        </TrialCard>
      </article>
    </Chrome>
  );
}
