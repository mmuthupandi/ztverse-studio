const stack = ["React", "Next.js", "Tailwind CSS", "Firebase", "TypeScript"];

export default function StackMarquee() {
  return (
    <section className="border-y border-border py-6 my-8">
      <div className="overflow-hidden py-6">
        <div className="flex gap-16 w-max animate-marquee">
          {[...stack, ...stack].map((t, i) => (
            <span
              key={i}
              className="font-display font-semibold text-2xl text-[#3A3850] whitespace-nowrap"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
