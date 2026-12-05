// src/pages/Game2D.jsx
import React from "react";
import CraftLayout from "../components/CraftLayout";
import {
  Chapter,
  Prose,
  FullImage,
  TwoUp,
  Gallery,
  RelatedProject,
  Reveal,
} from "../components/CaseStudy";

const galleryImages = [
  { src: "/assets/projects/2d-game/G1.2.webp", alt: "Game scene" },
  { src: "/assets/projects/2d-game/G6.2.webp", alt: "Game scene" },
];

const Game2D = () => (
  <CraftLayout
    index="Lab"
    area="Game Dev · Java"
    title="Java 2D Platformer: TFight"
    sponsor="University first project"
    tags={["Fixed timestep", "Collision", "Sprite sheets", "Tilemaps"]}
    lead="A retro side-scroller with a hand-rolled Java engine: a fixed-timestep game loop, collision system, and sprite animation built from scratch in Swing/AWT."
    heroImage="/assets/projects/2d-game/G2.2.webp"
    heroAlt="Game scene"
    meta={{
      role: "Solo developer: design & programming",
      team: "Individual project",
      timeline: "3 months · Sept-Dec 2023",
      tools: "Java, Java Swing, AWT, Photoshop",
    }}
  >
    <Chapter
      index="01"
      title="Built without an external engine"
    >
      <Prose>
        <p>
          The game loop, collision handling, and sprite animation were all
          written from scratch, a deliberate exercise in understanding what a
          game engine actually does under the hood.
        </p>
      </Prose>
    </Chapter>

    <Chapter index="02" title="The pieces that make it play">
      <TwoUp
        items={[
          {
            src: "/assets/projects/2d-game/G4.2.webp",
            alt: "Enemy AI",
            caption: "Enemy AI: patrols & triggers",
          },
          {
            src: "/assets/projects/2d-game/G5.2.webp",
            alt: "Pixel art",
            caption: "Pixel-art pipeline: Photoshop sprite sheets",
          },
        ]}
      />
      <FullImage
        src="/assets/projects/2d-game/G3.2.webp"
        alt="Level design"
        caption="Level design: layered tilemaps for ground, hazards, scenery"
      />
    </Chapter>

    <Chapter index="03" title="In motion">
      <Reveal className="not-prose">
        <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-black/10 bg-black">
          <video
            src="/assets/projects/2d-game/2DGame.mp4"
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        </div>
      </Reveal>
    </Chapter>

    <Chapter
      index="04"
      title="A playable, polished student game"
    >
      <Prose>
        <p>
          Shipped a complete 2D platformer without an external engine, with
          smooth controls and clear visual feedback.
        </p>
      </Prose>
      <Reveal>
        <div className="rounded-2xl border border-black/10 bg-primary/40 p-6 md:p-8">
          <div className="text-[11px] uppercase tracking-[0.25em] text-SageGray">
            Next steps
          </div>
          <ul className="mt-3 space-y-2 font-amiamie font-normal text-DarkLava/90 list-disc pl-5 marker:text-gold">
            <li>More levels and enemies</li>
            <li>Save/load system</li>
            <li>Richer audio and effects</li>
          </ul>
        </div>
      </Reveal>
    </Chapter>

    <Chapter index="05" title="Selected scenes">
      <Gallery images={galleryImages} />
    </Chapter>

    <RelatedProject
      to="/work/nsms"
      label="POS System"
      title="Back-office ops that power the bookings"
      text="Inventory, reporting, and scheduling in one fast desktop app."
      image="/assets/projects/nsms/NS4.webp"
      alt="NSMS dashboard"
    />
  </CraftLayout>
);

export default Game2D;
