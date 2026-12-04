import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import RoomStage from "../room/RoomStage";
import { Arrow } from "../brand/Arrow";

// Proof row. 400+ bookings: the total as of December 2026.
const proof = [
  {
    title: "400+ bookings",
    text: "Booking platform I designed and built for The Nail Fairy, a family nail business. Live at 2 locations.",
    link: { label: "The Nail Fairy case study", to: "/work/nail-fairy" },
  },
  {
    title: "2 live client sites",
    text: "Paid work: The Nail Fairy, and Penny Hill Nail & Spa, built on the same platform.",
    link: { label: "See Penny Hill", to: "/work/nail-fairy#penny-hill" },
  },
  {
    title: "Since 2019",
    text: "Product design and digital operations for a real small business, from paper booking to online.",
    link: { label: "About me", to: "/about" },
  },
];

const selected = [
  {
    to: "/work/badminton-queue",
    image: "/assets/projects/BadmintonQueue/bq0.webp",
    alt: "Badminton Queue screens: personal page, live session and home",
    meta: "Live product · Design + engineering · 2026",
    title: "A fair game, every Saturday",
    text: "A match-running app for a ~30-member club. Scores all 210 possible games in under 0.5 ms and lifted proper doubles from 37% to 99.8% in simulation.",
    tags: ["Next.js", "TypeScript", "Firestore", "Figma"],
    links: [
      { label: "Design", to: "/work/badminton-queue#design" },
      { label: "Engineering", to: "/work/badminton-queue#engineering" },
    ],
  },
  {
    to: "/work/nail-fairy",
    image: "/assets/projects/NFBooking/v2/card.webp",
    alt: "The Nail Fairy site on desktop and the Hollywood Nails site on a phone",
    meta: "Paid client work · Design + engineering · 2025–2026",
    title: "One booking platform, two salons",
    text: "Built for a family-run nail business and run live for a year, then rebuilt as two branded sites and a staff panel when the owner's second salon needed different rules.",
    tags: ["React", "Node", "MongoDB"],
    links: [
      { label: "Engineering", to: "/work/nail-fairy#engineering" },
      { label: "Brand", to: "/work/nail-fairy#brand" },
    ],
  },
  {
    to: "/work/splento",
    image: "/assets/projects/AIPlatform/aip0.webp",
    alt: "AI video platform for restaurants, prototype screens",
    meta: "UX research · With Splento · 2026",
    title: "AI video platform for restaurants",
    text: "Interviews, personas and usability evaluation in a team of 5. My final prototype set the direction.",
    tags: ["UX research", "Figma"],
  },
];

const more = [
  { to: "/work/nsms", title: "NSMS", meta: "Earlier work · Desktop salon management · 2024" },
  { to: "/work/2d-game", title: "2D game", meta: "Lab · Java platformer · 2022" },
  { to: "/work/shuttlecock-clicker", title: "Shuttlecock Clicker", meta: "Lab · Made by hand · 2026" },
];

function Card({ item, wide }) {
  return (
    <article className={`group flex flex-col gap-5 ${wide ? "md:col-span-2 md:grid md:grid-cols-[1.35fr_1fr] md:items-center md:gap-10" : ""}`}>
      <Link
        to={item.to}
        className="block overflow-hidden rounded-xl border border-line bg-surface"
        aria-label={item.title}
        tabIndex={-1}
      >
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </Link>
      <div className="flex flex-col gap-3">
        <span className="eyebrow">{item.meta}</span>
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.01em] md:text-[28px]">
          <Link to={item.to} className="hover:text-cobalt">
            {item.title}
          </Link>
        </h3>
        <p className="max-w-[52ch] leading-relaxed text-muted">{item.text}</p>
        <ul className="flex flex-wrap gap-2 pt-1">
          {item.tags.map((t) => (
            <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-5 pt-2">
          {(item.links || [{ label: "Read the case study", to: item.to }]).map((l) => (
            <Link key={l.to} to={l.to} className="inline-flex items-center gap-1.5 font-semibold text-cobalt hover:text-ink">
              {l.label} <Arrow className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

const Home = () => (
  <PageShell back={false}>
    <RoomStage />

    <section aria-label="Proof" className="shell py-10 md:py-14">
      <ul className="grid gap-10 sm:grid-cols-3 sm:gap-8">
        {proof.map((p, i) => (
          <li key={p.title} className={`flex flex-col gap-2 border-t-2 pt-5 ${i === 0 ? "border-cobalt" : "border-ink"}`}>
            <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.02em]">{p.title}</h2>
            <p className="leading-relaxed text-muted">{p.text}</p>
            <Link to={p.link.to} className="mt-1 w-fit font-mono text-xs font-medium text-cobalt hover:text-ink">
              {p.link.label} &rarr;
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section id="work" aria-labelledby="work-title" className="shell py-10 md:py-16">
      <h2 id="work-title" className="mb-10 flex items-baseline gap-3 text-[28px] font-semibold tracking-[-0.02em] md:text-4xl">
        <span className="font-mono text-base font-medium text-cobalt">01</span>
        Selected work
      </h2>
      <div className="grid gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
        {selected.map((item, i) => (
          <Card key={item.to} item={item} wide={i === 0} />
        ))}
      </div>
    </section>

    <section aria-labelledby="more-title" className="shell py-10 md:py-16">
      <h2 id="more-title" className="mb-6 flex items-baseline gap-3 text-[28px] font-semibold tracking-[-0.02em] md:text-4xl">
        <span className="font-mono text-base font-medium text-cobalt">02</span>
        More work
      </h2>
      <ul className="border-b border-line">
        {more.map((m) => (
          <li key={m.to}>
            <Link
              to={m.to}
              className="group flex items-center justify-between gap-4 border-t border-line py-5 hover:text-cobalt"
            >
              <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="text-xl font-semibold">{m.title}</span>
                <span className="eyebrow">{m.meta}</span>
              </span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="about-title" className="shell py-10 md:py-16">
      <div className="grid gap-6 border-t border-line pt-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <h2 id="about-title" className="flex items-baseline gap-3 text-[28px] font-semibold tracking-[-0.02em] md:text-4xl">
          <span className="font-mono text-base font-medium text-cobalt">03</span>
          About
        </h2>
        <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted">
          <p className="text-ink">
            Before I wrote software, I spent six years running the bookings and payments of a two-location business. I
            build from first-hand knowledge, not gathered requirements.
          </p>
          <p>MSc Advanced Computer Science, Queen Mary University of London. React, Next.js, TypeScript, Node and Figma.</p>
          <Link to="/about" className="inline-flex w-fit items-center gap-1.5 font-semibold text-cobalt hover:text-ink">
            More about me <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  </PageShell>
);

export default Home;
