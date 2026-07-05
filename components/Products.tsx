import { Smartphone, Gamepad2, Sparkles, Code2 } from "lucide-react";
import Reveal from "./Reveal";

const products = [
  { icon: Smartphone, title: "Apps", status: "In the verse" },
  { icon: Gamepad2, title: "Games", status: "In the verse" },
  { icon: Sparkles, title: "SaaS Tools", status: "In the verse" },
  { icon: Code2, title: "Open Source", status: "In the verse" },
];

export default function Products() {
  return (
    <section id="products" className="max-w-[1160px] mx-auto px-6 py-12">
      <Reveal>
        <div className="eyebrow mb-3">COMING FROM THE VERSE</div>
        <h2 className="font-display font-bold text-4xl mb-10 max-w-[520px]">
          Our own products, built alongside client work.
        </h2>
      </Reveal>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <div className="card-hover text-center bg-surface border border-border rounded-2xl p-7">
              <div className="w-11 h-11 mx-auto mb-4 rounded-[10px] flex items-center justify-center border border-violet/25 bg-gradient-to-br from-violet/15 to-cyan/10">
                <p.icon size={20} className="text-violet" />
              </div>
              <h3 className="font-display font-semibold text-base mb-1.5">
                {p.title}
              </h3>
              <span className="font-mono text-[11px] text-muted">
                {p.status}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
