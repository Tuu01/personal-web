// src/pages/NailFairy.jsx
// The Nail Fairy case study: version 1 (2025) and the two-salon rebuild
// (version 2, live December 2026). Copy from docs/nail-fairy-case-study.md,
// checked against the nsbooking repo. Every screen shows demo data.
import React from "react";
import { Link } from "react-router-dom";
import CraftLayout from "../components/CraftLayout";
import {
  Chapter,
  Prose,
  FullImage,
  TwoUp,
  Gallery,
  RelatedProject,
  Reveal,
  Part,
} from "../components/CaseStudy";

const PARTS = [
  { id: "engineering", label: "Engineering", anchors: ["penny-hill"] },
  { id: "design", label: "Design", anchors: ["brand"] },
];

const V2 = "/assets/projects/nail-fairy/v2";

const SC = `${V2}/screens`;

// Version 2, from the local test server (demo bookings) and the staff panel
// with a demo salon day. Screens that show reviews or a rating are left out:
// the test server's reviews are placeholders.
// Thumbnail: the whole screen fitted into 16:10, so nothing is cropped or enlarged.
const thumbed = (list) => list.map((it) => ({ ...it, thumb: `${SC}/thumbs/${it.src.split("/").pop()}` }));

const v2Sites = thumbed([
  { src: `${V2}/nf-home.webp`, alt: "The Nail Fairy home page: open now, free times and the Google rating" },
  { src: `${SC}/nf-desk-home-our-work.webp`, alt: "The Nail Fairy home page: recent sets" },
  { src: `${SC}/nf-desk-home-how-a-visit-works.webp`, alt: "The Nail Fairy: how a visit works, in four steps" },
  { src: `${SC}/nf-desk-home-price-list.webp`, alt: "The Nail Fairy price list" },
  { src: `${SC}/nf-desk-home-find-the-stall.webp`, alt: "The Nail Fairy: find the stall, hours and directions" },
  { src: `${SC}/nf-desk-home-questions.webp`, alt: "The Nail Fairy: questions" },
  { src: `${SC}/nf-desk-gallery.webp`, alt: "The Nail Fairy gallery page with filters by style" },
  { src: `${V2}/hw-home.webp`, alt: "Hollywood Nails home page: the booking rule by day under the headline" },
  { src: `${SC}/hw-desk-home-recent-sets.webp`, alt: "Hollywood Nails: recent sets" },
  { src: `${SC}/hw-desk-home-before-you-book.webp`, alt: "Hollywood Nails: before you book, how to pay and how long it takes" },
  { src: `${SC}/hw-desk-home-sets-for-your-occasion.webp`, alt: "Hollywood Nails: sets for Eid, weddings, proms and parties" },
  { src: `${V2}/hw-prices.webp`, alt: "Hollywood Nails price list, laid out like the printed sheet" },
  { src: `${SC}/hw-desk-home-how-a-visit-works.webp`, alt: "Hollywood Nails: how a visit works" },
  { src: `${SC}/hw-desk-home-find-us.webp`, alt: "Hollywood Nails: find us" },
  { src: `${SC}/hw-desk-gallery.webp`, alt: "Hollywood Nails gallery page" },
]);

const v2Phone = [
  { src: `${SC}/nf-phone-book-services.webp`, alt: "Nail Fairy booking, step 1: choose your services" },
  { src: `${SC}/nf-phone-book-picked.webp`, alt: "Nail Fairy booking: a service added, the total pinned at the bottom" },
  { src: `${SC}/nf-phone-book-addons.webp`, alt: "Nail Fairy booking, step 2: optional extras" },
  { src: `${SC}/nf-phone-book-time.webp`, alt: "Nail Fairy booking, step 3: choose a time" },
  { src: `${SC}/nf-phone-book-details.webp`, alt: "Nail Fairy booking, step 4: your details" },
  { src: `${SC}/nf-phone-book-done.webp`, alt: "Nail Fairy booking confirmed" },
  { src: `${SC}/hw-phone-book-services.webp`, alt: "Hollywood booking, step 1: choose your set" },
  { src: `${SC}/hw-phone-book-addons.webp`, alt: "Hollywood booking, step 2: finish your set" },
  { src: `${SC}/hw-phone-book-time.webp`, alt: "Hollywood booking, step 3: Sunday to Wednesday times" },
  { src: `${SC}/hw-phone-book-details.webp`, alt: "Hollywood booking, step 4: details and the design you have in mind" },
  { src: `${SC}/hw-phone-book-done.webp`, alt: "Hollywood appointment booked" },
  { src: `${SC}/hw-phone-find-us.webp`, alt: "Hollywood Nails on a phone: find us and our salons" },
];

const v2Staff = [
  ["today", "Today: the day's visits, staff from the rota and a one-tap walk-in"],
  ["calendar", "Calendar"],
  ["bookings", "Bookings list"],
  ["results", "Results against the pre-launch baseline"],
  ["salons", "Salons and their booking rules"],
  ["services", "Services and prices"],
  ["photos", "Gallery photos"],
  ["rota", "Rota: who works when, by level"],
  ["team", "Team"],
  ["offers", "Offers list, with consent rules"],
  ["settings", "Settings"],
].map(([k, alt]) => ({ src: `${SC}/admin-${k}.webp`, thumb: `${SC}/thumbs/admin-${k}.webp`, alt: `Staff panel, ${alt}. Demo data.` }));

// Version 1: every screen from the original case study.
const V1 = "/assets/projects/nail-fairy";
const v1Screens = [
  ["N1", "Version 1 home page"],
  ["N2", "Services by category"],
  ["N3", "Booking a service: choosing a day and time"],
  ["N4", "Services grid with availability"],
  ["N5", "Booking call to action and footer"],
  ["N6", "About us"],
  ["N7", "Contact and locations"],
  ["N8", "Admin dashboard: services, appointments, customers and latest bookings"],
  ["N9", "Admin calendar of appointments"],
  ["N10", "Admin: add a service"],
  ["N11", "Admin: service list"],
  ["N12", "Admin settings"],
].map(([n, alt]) => ({ src: `${V1}/${n}.webp`, thumb: `${V1}/thumbs/${n}.webp`, alt: `${alt}, version 1` }));


// Bullet list in the case-study type.
const List = ({ items }) => (
  <Reveal>
    <ul className="font-amiamie font-normal text-base leading-[1.7] text-DarkLava/90 max-w-[60ch] space-y-3 list-disc pl-5 marker:text-gold">
      {items.map(([lead, text]) => (
        <li key={lead}>
          <strong>{lead}</strong> {text}
        </li>
      ))}
    </ul>
  </Reveal>
);

// Phone screens side by side at their own shape (no crop).
const Phones = ({ items }) => (
  <div className="grid grid-cols-2 items-start gap-3 sm:gap-6 md:max-w-[720px]">
    {items.map((it) => (
      <figure key={it.src} className="space-y-2">
        <div className="overflow-hidden rounded-[22px] border border-black/10 bg-neutral-100 p-1.5">
          <img src={it.src} alt={it.alt} loading="lazy" width="390" height="844" className="h-auto w-full rounded-[16px]" />
        </div>
        <figcaption className="text-[11px] uppercase tracking-[0.25em] text-SageGray">{it.caption}</figcaption>
      </figure>
    ))}
  </div>
);

const NailFairy = () => (
  <CraftLayout
    index="Engineering · Design"
    parts={PARTS}
    area="Full-Stack · UX"
    title="Nail Fairy: booking platform for two salons"
    sponsor="Live client project · nailfairy.co.uk and hollywood.nailfairy.co.uk"
    live="https://www.nailfairy.co.uk/"
    tags={["React", "Node / Express", "MongoDB", "UX", "Testing"]}
    lead="I built a booking platform for a market-stall nail salon in Bradford and ran it live for a year. Then I rebuilt it as two branded sites and a staff panel, because the owner's second salon needed a different approach."
    heroImage={`${V2}/hero.webp`}
    heroSrcSet={`${V2}/hero-1200.webp 1200w, ${V2}/hero.webp 2400w`}
    heroAlt="The Nail Fairy and Hollywood Nails home pages side by side"
    meta={{
      role: "Sole developer and designer: UX, frontend, backend, deployment, testing",
      team: "Solo, with feedback from the owner and salon staff",
      timeline: "Version 1: 2025. Version 2: Nov to Dec 2026, live December 2026",
      tools: "React, Vite, Tailwind, Node/Express, MongoDB, Google Places API, Resend, Vercel, Railway. Claude Code as an AI pair programmer",
    }}
  >
    <Chapter index="01" title="Phone bookings were slow and easy to get wrong. Then a second salon needed different rules.">
      <Prose>
        <p>
          At first the salon needed fewer back-and-forth messages, no double-booking, and a flow that works well on
          phones, where most customers book. Version 1 did that.
        </p>
        <p>A year later the owner had two salons with different customers:</p>
      </Prose>
      <List
        items={[
          ["The Nail Fairy", "is a quick, walk-in market stall."],
          [
            "Hollywood Nails",
            "is a calm salon for event sets. It takes bookings Sunday to Wednesday and walk-ins Thursday to Saturday.",
          ],
        ]}
      />
      <Prose>
        <p>
          Both salons share staff. One generic site, with one set of rules and card payment up front, didn&rsquo;t suit
          either salon.
        </p>
      </Prose>
    </Chapter>

    <Chapter index="02" title="Version 1: where it started (2025)">
      <Prose>
        <p>
          The first build was one site for one salon, and it ran live for a year. It replaced phone and message
          bookings with self-serve, and it is the version the rebuild kept the good parts of.
        </p>
      </Prose>
      <List
        items={[
          [
            "No double-booking:",
            "each time slot has an atomic counter in MongoDB, so two people booking the same slot at once can't both get it.",
          ],
          [
            "Card payment, checked on the server:",
            "a full Stripe Checkout per appointment, with the payment status read back from Stripe rather than trusted from the browser. Switched off later at the owner's request.",
          ],
          [
            "Accounts:",
            "email and password or Google sign-in, matched to one account by email, and a password reset whose token is hashed, single-use and expires in an hour.",
          ],
          [
            "Admin for the front desk:",
            "appointments as a table and a calendar, with manual entry for phone bookings and walk-ins.",
          ],
        ]}
      />
      <TwoUp
        items={[
          { src: `${V2}/v1-home.webp`, alt: "Version 1 home page", caption: "Before: version 1, one site" },
          { src: `${V2}/nf-home.webp`, alt: "Version 2 Nail Fairy home page", caption: "After: version 2, The Nail Fairy" },
        ]}
      />
      <Prose>
        <p>
          What it couldn&rsquo;t do was the second salon: one set of rules, accounts before booking and card payment
          up front suited neither the walk-in stall nor the event salon. That is why version 2 is a rebuild, not a
          reskin.
        </p>
      </Prose>
    </Chapter>

    <Part id="engineering" label="Engineering" intro="How the platform is built and where it runs.">
      <Chapter index="03" title="One backend, two branded sites">
        <List
          items={[
            [
              "One codebase, two sites:",
              "the same frontend is built twice with a brand flag. Colour, type, wording and brand rules live in a brand file. Pages, booking flow and API calls are shared.",
            ],
            [
              "Rules per salon:",
              "booking days, hours, lead time and how far ahead customers can book are set for each salon in the admin, not in the code.",
            ],
            [
              "Capacity from the rota:",
              "free seats are worked out from who is working and their level, with seats held back for walk-ins. Version 1 used a fixed number of bookings per time slot.",
            ],
            [
              "Guest booking:",
              "customers book with a name and phone number and manage the booking from a link. There are no accounts, and two no-shows close online booking for that phone number only.",
            ],
            [
              "Emails in each salon's design:",
              "confirmation, cancellation and a day-before reminder, with a plain-text version and colours that hold up where email apps drop CSS backgrounds.",
            ],
            ["Payment in the salon:", "the Stripe integration from version 1 is switched off, at the owner's request."],
          ]}
        />
      </Chapter>

      <Chapter index="04" title="Data that stays honest">
        <List
          items={[
            [
              "Google reviews",
              "come from the Places API (New), newest first and never filtered, cached for a day, with failures retried after 10 minutes.",
            ],
            [
              "Only confirmed facts:",
              "every price, rating or claim comes from the booking system or a facts file the owner confirmed. Anything unconfirmed stays hidden.",
            ],
            [
              "Analytics without personal data:",
              "the booking funnel stores only daily counts for each salon and step. There are no cookies, IP addresses or third-party scripts, so the site needs no cookie banner.",
            ],
            [
              "Consent for offers:",
              "an unticked box at booking and walk-in. The wording shown, the time and who recorded it are saved. The newest answer counts, and the owner can remove anyone.",
            ],
          ]}
        />
      </Chapter>

      <Chapter index="05" title="How I tested it">
        <Reveal>
          <ul className="font-amiamie font-normal text-base leading-[1.7] text-DarkLava/90 max-w-[60ch] space-y-3 list-disc pl-5 marker:text-gold">
            <li>
              45 backend tests (booking rules, capacity, the staff panel, emails, the gallery, the API) that must pass
              before every commit.
            </li>
            <li>A test server that runs in memory, so every screen can be used without touching the live database.</li>
            <li>
              Scripted headless-Chrome checks at 1280, 390 and 320px for sideways scrolling, broken images, missing alt
              text and console errors.
            </li>
            <li>Nothing is pushed, deployed or changed in the live database without the owner&rsquo;s written approval.</li>
          </ul>
        </Reveal>
      </Chapter>

      {/* Another business on the same platform: kept to an aside so the page
          stays about one website. */}
      <aside
        id="penny-hill"
        className="scroll-mt-[136px] grid items-center gap-6 rounded-xl border border-line p-5 md:grid-cols-[1fr_1.4fr] md:p-6"
      >
        <a
          href="https://pennyhillbooking.tuuhyped.co.uk"
          target="_blank"
          rel="noreferrer"
          className="block overflow-hidden rounded-lg border border-line"
        >
          <img
            src="/assets/projects/penny-hill/ph-home.webp"
            alt="Penny Hill Nail & Spa booking site, home page"
            loading="lazy"
            className="block h-auto w-full"
          />
        </a>
        <div className="flex flex-col gap-2">
          <p className="eyebrow">Reused for a second business</p>
          <h3 className="text-xl font-semibold">Penny Hill Nail &amp; Spa</h3>
          <p className="leading-relaxed text-muted">
            A salon in Hunslet, Leeds runs on a separate build of this platform, with its own services, look and
            location, and the same booking flow.
          </p>
          <a
            href="https://pennyhillbooking.tuuhyped.co.uk"
            target="_blank"
            rel="noreferrer"
            className="w-fit font-semibold text-cobalt underline underline-offset-4 hover:text-ink"
          >
            pennyhillbooking.tuuhyped.co.uk
          </a>
        </div>
      </aside>
    </Part>

    <Part
      id="design"
      label="Design"
      intro="The booking flow customers use on their phones, two brands, and a staff panel for a busy shop floor."
    >
      <Chapter index="03" title="A short, guided sequence">
        <Prose>
          <p>
            Services, optional add-ons, a time, then your details. The step count, the choice so far and the price
            stay visible, so customers always know where they are and what&rsquo;s left. Walking in is offered on the
            time step too.
          </p>
        </Prose>
        <Phones
          items={[
            { src: `${V2}/nf-home-phone.webp`, alt: "The Nail Fairy home page on a phone", caption: "Home, on a phone" },
            {
              src: `${V2}/book-time.webp`,
              alt: "Choose a time: days across the top, times below, the choice and price pinned at the bottom",
              caption: "Step 3: choosing a time",
            },
          ]}
        />
      </Chapter>

      <Chapter index="04" title="Each salon's home page leads with what its customers need">
        <List
          items={[
            ["Nail Fairy:", "open now, the next free times today, and the Google rating. Walking in is always an option."],
            [
              "Hollywood:",
              "the booking rule by day sits under the headline, so walk-in customers see it before they try to book.",
            ],
            [
              "The Hollywood price list",
              "copies the salon's printed A4 sheet, but its prices come from the booking system, so the site and the salon never disagree.",
            ],
          ]}
        />
        <TwoUp
          items={[
            { src: `${V2}/nf-home.webp`, alt: "The Nail Fairy home page", caption: "The Nail Fairy: walk-in first" },
            { src: `${V2}/hw-home.webp`, alt: "Hollywood Nails home page", caption: "Hollywood: book ahead or walk in, by day" },
          ]}
        />
        <FullImage src={`${V2}/hw-prices.webp`} alt="Hollywood Nails price list" caption="Hollywood price list, from the booking system" />
      </Chapter>

      <Chapter index="05" title="A staff panel made for the shop floor">
        <Prose>
          <p>
            Staff use a tablet at the desk between customers. The panel opens on <strong>Today</strong>: who&rsquo;s
            working from the rota, the day&rsquo;s visits, and a one-tap walk-in. The owner gets a{" "}
            <strong>Results</strong> screen compared with a baseline taken from 12 weeks of live bookings. Each person can
            use it in English or Vietnamese.
          </p>
        </Prose>
        <FullImage src={`${V2}/admin-today.webp`} alt="Staff panel, Today screen" caption="Today, with demo data" />
        <FullImage src={`${V2}/admin-results.webp`} alt="Staff panel, Results screen" caption="Results, with demo data" />
      </Chapter>

      <Chapter id="brand" index="06" title="The Nail Fairy brand">
        <Prose>
          <p>
            The Nail Fairy is a walk-in nail stall on Darley Street Market, Bradford, open since 2004. I made its first
            logo in 2024, then the full identity, finished in 2026. Version 2 of the site is the first build to use it,
            and Hollywood Nails got its own identity alongside.
          </p>
          <p>
            <Link to="/visual/nail-fairy" className="font-semibold text-cobalt underline underline-offset-4 hover:text-ink">
              See both brand identities
            </Link>
          </p>
        </Prose>
      </Chapter>

      <Chapter index="07" title="Accessibility">
        <Prose>
          <p>
            Text contrast of at least 4.5:1, 44px touch targets, visible keyboard focus, headings in order, reduced
            motion respected, and no sideways scrolling down to 320px wide.
          </p>
        </Prose>
      </Chapter>
    </Part>

    <Chapter index={{ engineering: "06", design: "08" }} title="Outcome">
      <Prose>
        <p>
          <strong>400+ bookings</strong> have been made through the platform so far. <strong>Version 1</strong> was live for a year. Bookings moved from phone and messages to self-serve, and the
          same platform was reused for a second business.
        </p>
        <p>
          <strong>Version 2</strong> went live in December 2026 on both sites. A baseline of 12 weeks of bookings was
          taken on launch day; kept bookings, no-shows and where people drop out of the booking steps will be compared
          with it at two weeks, a month and a quarter.
        </p>
      </Prose>
      <Reveal>
        <div className="rounded-2xl border border-black/10 bg-primary/40 p-6 md:p-8">
          <div className="text-[11px] uppercase tracking-[0.25em] text-SageGray">What I learned</div>
          <ul className="mt-3 space-y-2 font-amiamie font-normal text-DarkLava/90 list-disc pl-5 marker:text-gold">
            <li>
              Asking &ldquo;who is this for?&rdquo; changed the design more than any visual choice did. The stall and the
              salon needed different first screens.
            </li>
            <li>Leaving a section empty beats filling it with a guess, especially for a small business whose customers know the owner.</li>
            <li>
              Building in limits early, like no personal data in analytics and nothing live without approval, kept the
              project simple and safe to hand over.
            </li>
          </ul>
          <div className="mt-6 text-[11px] uppercase tracking-[0.25em] text-SageGray">Next steps</div>
          <ul className="mt-3 space-y-2 font-amiamie font-normal text-DarkLava/90 list-disc pl-5 marker:text-gold">
            <li>Report the before-and-after figures.</li>
            <li>A &ldquo;said yes to offers&rdquo; button on existing bookings.</li>
            <li>Calendar sync with the salon&rsquo;s till system.</li>
          </ul>
        </div>
      </Reveal>
    </Chapter>

    <Chapter index={{ engineering: "07", design: "09" }} title="Selected screens">
      <Prose>
        <p className="text-SageGray">
          Every screen uses demo data: test bookings and a fictional salon day. Click any screen to see it in full.
        </p>
      </Prose>
      <h3 className="pt-2 text-lg font-semibold">Version 2 · the two sites</h3>
      <Gallery images={v2Sites} wide />
      <h3 className="pt-4 text-lg font-semibold">Version 2 · booking on a phone</h3>
      <Gallery images={v2Phone} tall />
      <h3 className="pt-4 text-lg font-semibold">Version 2 · staff panel</h3>
      <Gallery images={v2Staff} wide />
      <h3 className="pt-4 text-lg font-semibold">Version 1 · 2025</h3>
      <Gallery images={v1Screens} wide />
    </Chapter>

    <RelatedProject
      to="/work/splento"
      label="AI Video Platform"
      title="UX for AI-generated restaurant promos"
      text="Mobile-first discovery, lightweight editing, clear licensing."
      image="/assets/projects/splento/aip0.webp"
      alt="AI video platform"
    />
  </CraftLayout>
);

export default NailFairy;
