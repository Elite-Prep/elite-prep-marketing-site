import Link from "next/link";
import EliteTempoMark from "./EliteTempoMark";
import { APP_STORE_URL, BG, DOWNLOAD_PATH, INK, MUTED, PLAY_STORE_URL, etUrl } from "./theme";

/* Header, footer and page frame shared by EVERY Elite Tempo page, the home page
 * included. The 2026-11-03 audit found three different designs on one site: the
 * home page in the new light look, the library pages in the older Avenir look with
 * a different header, and the legal pages in an older one still with the retired
 * gold logo and no header or footer at all. This file is now the only header and
 * footer, so they cannot drift apart again.
 *
 * Links are written as the PUBLISHED addresses (/tempos, not /elite-tempo/tempos).
 * The old prefixed form still works but answered every click with a redirect. */

/* Same word as the App Store badge on the page, so one action has one name. */
export const TRIAL_CTA = "Download app";

/* The pill header from the home page: the mark and name, the three places people
   look for, and the one button. Below md the library link moves to the footer;
   FAQs stays, because a phone visitor looks for it first (prices left the home page 11-04). */
export function SiteHeader() {
  return (
    <header className="flex justify-center px-4 pt-4">
      <div
        className="flex items-center gap-[clamp(4px,2vw,40px)] rounded-full py-[6px] pl-4 pr-[6px] md:pl-5"
        style={{ background: "rgba(255,255,255,0.78)" }}
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 no-underline"
          aria-label="Elite Tempo home"
          style={{ color: INK }}
        >
          <EliteTempoMark size={18} fill={INK} />
          <span className="whitespace-nowrap text-base font-semibold tracking-[0.02em]">
            Elite Tempo
          </span>
        </Link>
        {/* Pricing shows on every phone, FAQs from sm, the library link from md.
            The name always shows: on a 390 wide iPhone, name, FAQs and the button
            are all that fit. */}
        <nav aria-label="Main" className="flex items-center gap-0 md:gap-1">
          {[
            { label: "Tempo library", href: "/tempos", wide: "md" as const },
            { label: "FAQs", href: "/faq", wide: null },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`${l.wide === "md" ? "hidden md:inline-flex" : l.wide === "sm" ? "hidden sm:inline-flex" : "inline-flex"} min-h-11 items-center rounded-full px-2 text-[15px] font-medium no-underline transition-colors hover:bg-black/5 md:px-3`}
              style={{ color: INK }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          href={DOWNLOAD_PATH}
          className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-[18px] text-[15px] font-medium text-white no-underline transition hover:brightness-125"
          style={{ background: INK }}
        >
          {/* "Download" alone under 430 wide, so name, Pricing and the button fit a
              375 wide iPhone with room on both sides. Same verb as the App Store badge. */}
          {/* One word on every screen size (blind review, 11-04). */}
          Download
        </a>
      </div>
    </header>
  );
}

export function SkipLink() {
  return (
    <a href="#content" className="et-skip">
      Skip to content
    </a>
  );
}

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Tempo library", href: "/tempos" },
      { label: "Pre-shot routine", href: "/pre-shot-routine" },
      { label: "Tempo by club", href: "/tempo-by-club" },
      { label: "FAQs", href: "/faq" },
      { label: "How we time swings", href: "/how-we-time-swings" },
    ],
  },
  {
    title: "Compare",
    links: [{ label: "Compare", href: "/vs" }],
  },
  {
    title: "Company",
    links: [
      { label: "Contact us", href: "mailto:ebusalacchi@eliteprep.app" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/elitetempogolf",
    icon: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17.25 5.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/elitetempogolf/",
    icon: "M14 8h3V4h-3c-2.76 0-5 2.24-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.55.45-1 1-1Z",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@elitetempogolf",
    icon: "M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@elitetempo",
    icon: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z",
  },
];

/* Footer, structured like Bevel's: the mark and copyright, three short link
   columns, the social icons, then the legal line. Column titles and the legal line
   use FAINT, which now clears 4.5:1; the old #676759 measured 3.1:1. */
export function SiteFooter() {
  /* The footer as it was, in black and tightened (Eric, 11-05): the name top left,
     Explore / Connect / Legal columns, one line and the copyright under a hairline.
     He did not want the giant wordmark. */
  const groups = [
    { title: "Explore", links: FOOTER_COLUMNS.flatMap((c) => c.links).filter((l) => !["Terms of Use", "Privacy Policy"].includes(l.label)) },
    { title: "Connect", links: SOCIALS.map((so) => ({ label: so.label, href: so.href })) },
    { title: "Legal", links: [{ label: "Terms of Use", href: "/terms" }, { label: "Privacy Policy", href: "/privacy" }] },
  ];
  return (
    <footer className="mt-[clamp(56px,8vw,96px)] bg-[#171717] text-white">
      <div className="mx-auto max-w-[1240px] pb-6 pl-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] pt-10">
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-10">
          <Link href="/" aria-label="Elite Tempo home" className="inline-flex min-h-11 items-center gap-2.5 text-white no-underline">
            <EliteTempoMark size={22} fill="#FFFFFF" />
            <span className="text-[19px] font-semibold leading-none tracking-[-0.01em]">Elite Tempo</span>
          </Link>
          <nav aria-label="Footer" className="grid w-full grid-cols-[1.4fr_1fr_1fr] gap-x-4 sm:w-auto sm:gap-x-12">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="m-0 text-[14px] text-white/50">{g.title}</p>
                <ul className="m-0 mt-2 list-none p-0">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                        className="inline-flex min-h-9 items-center text-[14px] text-white no-underline sm:text-[15px] hover:underline hover:underline-offset-4"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[13px] text-white/50">
          <p className="m-0">Time your swing and your routine.</p>
          <p className="m-0">© {new Date().getFullYear()} Elite Prep Inc.</p>
        </div>
        <p className="m-0 mt-4 max-w-[62em] text-[12px] leading-[1.5] text-white/60">
          Elite Tempo is not affiliated with or endorsed by any player, tour, or event named on this site.
        </p>
      </div>
    </footer>
  );
}

/* Apple's and Google's own badges, side by side, both black (Apple's black badge
   from the same art, Google's official badge with its empty margin trimmed). Their
   visible words are their accessible names, so a screen reader says what a sighted
   visitor reads. */
export function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-2.5 min-[400px]:gap-3 ${className}`}>
      <a href={APP_STORE_URL} className="inline-block rounded-[10px] transition duration-200 hover:brightness-125">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/elite-tempo/app-store-badge-black.svg" alt="Download on the App Store" width={168} height={56} className="block h-[48px] w-auto min-[400px]:h-14" />
      </a>
      <a href={PLAY_STORE_URL} className="inline-block rounded-[10px] transition duration-200 hover:brightness-125">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/elite-tempo/google-play-badge.png" alt="Get it on Google Play" width={188} height={56} className="block h-[48px] w-auto min-[400px]:h-14" />
      </a>
    </div>
  );
}

/* The closing call to action on every inner page, in the home page's pricing look. */
export function TrialCard({
  title,
  children,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      className="mt-16 rounded-[28px] px-[clamp(24px,5vw,56px)] py-[clamp(36px,6vw,64px)] text-center"
      style={{
        background:
          "radial-gradient(70% 100% at 50% 100%, #FFF05A 0%, rgba(255, 240, 90, 0) 75%), #FFF9EF",
      }}
    >
      <h2
        className="m-0 text-[clamp(36px,5vw,54px)]"
        style={{ color: INK, textWrap: "balance" }}
      >
        {title}
      </h2>
      <p
        className="mx-auto mt-3 max-w-[30em] text-[16px] leading-[1.5]"
        style={{ color: "#4D4D44" }}
      >
        {children}
      </p>
      <StoreButtons className="mt-7" />
    </section>
  );
}

export default function Chrome({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex min-h-screen flex-col antialiased"
      style={{ background: BG, color: INK }}
    >
      <SkipLink />
      <SiteHeader />
      <main id="content" className="et-prose flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

/* A crumb trail, rendered and marked up. Google builds the grey path it shows
   above a result title from BreadcrumbList. */
export function Breadcrumbs({
  trail,
}: {
  trail: { name: string; href?: string }[];
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-[14px]"
      style={{ color: MUTED }}
    >
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-1">
        {trail.map((crumb, i) => (
          <li key={crumb.name} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>/</span>}
            {crumb.href ? (
              <Link
                href={crumb.href}
                className="inline-flex min-h-11 items-center px-1 underline-offset-4 hover:underline"
              >
                {crumb.name}
              </Link>
            ) : (
              <span aria-current="page" className="px-1">
                {crumb.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function breadcrumbSchema(trail: { name: string; href?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      ...(crumb.href
        ? { item: etUrl(crumb.href.replace(/^\/elite-tempo/, "") || "/") }
        : {}),
    })),
  };
}
