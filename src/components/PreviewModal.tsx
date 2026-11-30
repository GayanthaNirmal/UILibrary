import { useEffect, useState } from "react";
import { Eye, Heart, X } from "lucide-react";
import {
  AnimationComponent,
  buildSrcDoc,
  formatCount,
} from "../data/components";
import CopyButton from "./CopyButton";

type Tab = "HTML" | "CSS" | "JS";
const TABS: Tab[] = ["HTML", "CSS", "JS"];

interface PreviewModalProps {
  component: AnimationComponent;
  likes: number;
  views: number;
  liked: boolean;
  onToggleLike: () => void;
  onClose: () => void;
}

export default function PreviewModal({
  component,
  likes,
  views,
  liked,
  onToggleLike,
  onClose,
}: PreviewModalProps) {
  const [tab, setTab] = useState<Tab>("HTML");

  const code: Record<Tab, string> = {
    HTML: component.html,
    CSS: component.css,
    JS: component.js.trim() ? component.js : "// No JavaScript needed for this one",
  };

  // Esc closes, background scroll locked while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${component.title} preview`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel relative flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#101010] ring-1 ring-white/10"
      >
        {/* Aurora accent line */}
        <div className="h-[2px] w-full shrink-0 animate-[aurora-slide_4s_linear_infinite] bg-gradient-to-r from-[#7cff67] via-[#B497CF] to-[#5227FF] bg-[length:200%_100%]" />

        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 className="truncate font-body text-lg font-semibold text-white">
              {component.title}
            </h2>
            <p className="font-body text-xs text-white/50">{component.category}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-2 font-body text-xs text-white/60 ring-1 ring-white/10">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {formatCount(views)}
            </span>
            <button
              type="button"
              onClick={onToggleLike}
              aria-pressed={liked}
              aria-label={liked ? "Unlike" : "Like"}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 font-body text-xs ring-1 transition-all duration-300 active:scale-90 ${
                liked
                  ? "bg-rose-500/15 text-rose-400 ring-rose-500/40"
                  : "bg-white/5 text-white/60 ring-white/10 hover:text-white"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  liked ? "scale-110 fill-rose-500 text-rose-500" : ""
                }`}
                aria-hidden="true"
              />
              {formatCount(likes)}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/70 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body: full preview + code */}
        <div className="code-scroll min-h-0 flex-1 overflow-y-auto px-5 pb-5 sm:px-6 sm:pb-6">
          {/* Full live preview */}
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            <iframe
              title={`${component.title} full preview`}
              srcDoc={buildSrcDoc(component)}
              sandbox="allow-scripts"
              className="aspect-video w-full border-0 bg-[#0a0a0a]"
            />
          </div>

          {/* Tabs + copy */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-full bg-white/5 p-1 ring-1 ring-white/10">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`rounded-full px-4 py-1.5 font-body text-xs font-semibold transition-all duration-300 ${
                    tab === t
                      ? "bg-white text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <CopyButton text={code[tab]} label={`Copy ${tab}`} className="px-3.5 py-2" />
          </div>

          {/* Code block */}
          <pre
            key={tab}
            className="code-scroll modal-code mt-3 max-h-72 overflow-auto rounded-2xl bg-black/60 p-4 font-mono text-[13px] leading-relaxed text-[#c9d1d9] ring-1 ring-white/10"
          >
            <code>{code[tab]}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
