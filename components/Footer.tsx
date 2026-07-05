export default function Footer() {
  return (
    <footer className="border-t border-border py-7 px-6">
      <div className="max-w-[1160px] mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src="/assets/zt-logo-blue.png" alt="ZTverse" className="h-6 w-auto object-contain grayscale opacity-60" />
          <span className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} ZTverse Studios. All rights reserved.
          </span>
        </div>
        <span className="font-mono text-xs text-[#3A3850]">
          Beyond Ideas. Beyond Limits.
        </span>
      </div>
    </footer>
  );
}
