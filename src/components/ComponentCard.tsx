import { Eye, Heart } from "lucide-react";
import {
  AnimationComponent,
  buildSnippet,
  buildSrcDoc,
  formatCount,
} from "../data/components";
import CopyButton from "./CopyButton";

interface ComponentCardProps {
  component: AnimationComponent;
  likes: number;
  views: number;
  liked: boolean;
  onOpen: () => void;
}

export default function ComponentCard({
  component,
  likes,
  views,
  liked,
  onOpen,
}: ComponentCardProps) {
  return (
    <article
      onClick={onOpen}
      className="group cursor-pointer overflow-hidden rounded-2xl bg-[#131313] ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1 hover:ring-white/15 hover:shadow-[0_12px_40px_rgba(82,39,255,0.15)]"
    >
      {/* Live preview thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
        <iframe
          title={`${component.title} preview`}
          srcDoc={buildSrcDoc(component)}
          loading="lazy"
          sandbox="allow-scripts"
          tabIndex={-1}
          className="pointer-events-none h-[200%] w-[200%] origin-top-left scale-50 border-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 rounded-full bg-black/70 px-3 py-1 font-body text-[11px] font-medium text-white/90 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Click for full preview
        </span>
      </div>

      {/* Meta */}
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="truncate font-body text-base font-semibold text-white">
            {component.title}
          </h3>
          <p className="mt-0.5 truncate font-body text-xs text-white/50">
            {component.category}
          </p>
          <div className="mt-2 flex items-center gap-3 font-body text-[11px] text-white/40">
            <span className="flex items-center gap-1">
              <Heart
                className={`h-3 w-3 ${liked ? "fill-rose-500 text-rose-500" : ""}`}
                aria-hidden="true"
              />
              {formatCount(likes)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" aria-hidden="true" />
              {formatCount(views)}
            </span>
          </div>
        </div>
        <CopyButton text={buildSnippet(component)} className="shrink-0 px-3 py-2" />
      </div>
    </article>
  );
}
