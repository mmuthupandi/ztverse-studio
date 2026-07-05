import { Globe, Code2, Palette, Boxes } from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Fast, modern marketing sites and web presences built to convert visitors into clients.",
  },
  {
    icon: Code2,
    title: "Web Applications",
    desc: "Full-stack products with React and Next.js — dashboards, portals, and internal tools.",
  },
  {
    icon: Boxes,
    title: "Custom Software",
    desc: "Bespoke systems engineered around how your business actually operates.",
  },
  {
    icon: Palette,
    title: "UI/UX & Product Design",
    desc: "Interfaces designed for clarity first, delight second — never the other way around.",
  },
];

export default function Services() {
  return (
    <section id="services" className="max-w-[1160px] mx-auto px-6 py-12">
      <Reveal>
        <div className="eyebrow mb-3">WHAT WE BUILD</div>
        <h2 className="font-display font-bold text-4xl mb-10 max-w-[520px]">
          Core services, engineered end to end.
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div className="card-hover h-full bg-surface border border-border rounded-2xl p-7">
              <div className="w-11 h-11 rounded-[10px] flex items-center justify-center mb-4 border border-violet/25 bg-gradient-to-br from-violet/15 to-cyan/10">
                <s.icon size={20} className="text-cyan" />
              </div>
              <h3 className="font-display font-semibold text-[17px] mb-2.5">
                {s.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
