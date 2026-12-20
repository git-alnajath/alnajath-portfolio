import { ArrowUp, Sparkle } from "../ui/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 font-mono text-[10px] uppercase tracking-[0.18em] text-dim md:flex-row">
        <span>© {new Date().getFullYear()} Al Najath J</span>
        <span className="flex items-center gap-2">
          Designed &amp; built in Chennai
          <Sparkle size={10} className="text-accent" />
        </span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 transition-colors hover:text-ivory"
        >
          Back to top <ArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
}
