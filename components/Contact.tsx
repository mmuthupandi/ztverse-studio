import { Mail } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-[1160px] mx-auto px-6 pt-10 pb-28 text-center"
    >
      <Reveal>
        <h2
          className="font-display font-bold mb-4"
          style={{ fontSize: "clamp(30px, 4.5vw, 48px)" }}
        >
          Let&apos;s build something
          <br />
          <span className="text-gradient">beyond limits.</span>
        </h2>
        <p className="text-muted text-base max-w-[460px] mx-auto mb-8">
          Tell us about your project — website, app, or product — and
          we&apos;ll get back within a day.
        </p>
        <a
          href="mailto:hello@ztverse.in"
          className="btn-primary inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-[15px] font-semibold"
        >
          <Mail size={16} /> hello@ztverse.in
        </a>
      </Reveal>
    </section>
  );
}
