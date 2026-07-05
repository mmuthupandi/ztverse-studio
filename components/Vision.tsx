import Reveal from "./Reveal";
import ScrollFloat from "./ScrollFloat";

export default function Vision() {
  return (
    <section
      id="studio"
      className="max-w-[1160px] mx-auto px-6 pt-8 pb-24 grid grid-cols-1 md:grid-cols-2 gap-14"
    >
      <Reveal>
        <div className="eyebrow mb-3">THE NAME</div>
        <ScrollFloat
          containerClassName="!my-0 mb-4"
          textClassName="font-display font-bold text-3xl"
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="top bottom-=10%"
          scrub={false}
        >
          ZT is Zeta. Verse is universe.
        </ScrollFloat>
        <p className="text-muted leading-relaxed text-[15.5px]">
          Together, ZTverse is a universe of technology, products, and
          experiences — not a single service, but an evolving ecosystem.
          What starts with client work becomes a studio that ships its own
          apps, games, and tools.
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="eyebrow mb-3">THE VISION</div>
        <ScrollFloat
          containerClassName="!my-0 mb-4"
          textClassName="font-display font-bold text-3xl"
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="top bottom-=10%"
          scrub={false}
        >
          From studio to ecosystem.
        </ScrollFloat>
        <p className="text-muted leading-relaxed text-[15.5px]">
          We&apos;re building toward a recognizable technology ecosystem —
          not a consulting shop, not a freelance outfit. A product-driven
          company where open-source tools and commercial products live
          alongside client work.
        </p>
      </Reveal>
    </section>
  );
}
