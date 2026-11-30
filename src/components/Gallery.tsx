import { useMemo, useRef, useState, useEffect } from "react";
import { Check, ChevronDown, Clock, Eye, Heart } from "lucide-react";
import { AnimationComponent, COMPONENTS } from "../data/components";
import { SearchIcon } from "./icons";
import ComponentCard from "./ComponentCard";
import PreviewModal from "./PreviewModal";

type SortKey = "latest" | "views" | "likes";

const SORT_OPTIONS: { key: SortKey; label: string; icon: typeof Clock }[] = [
  { key: "latest", label: "Latest", icon: Clock },
  { key: "views", label: "Most Viewed", icon: Eye },
  { key: "likes", label: "Most Liked", icon: Heart },
];

/** Per-visitor likes/views stored in the browser. */
type StoredStats = Record<string, { liked?: boolean; views?: number }>;
const STATS_KEY = "uilibrary-stats";

/** How many cards show initially and per "See more" click. */
const PAGE_SIZE = 12;

function loadStats(): StoredStats {
  try {
    return JSON.parse(localStorage.getItem(STATS_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function Gallery() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("latest");
  const [sortOpen, setSortOpen] = useState(false);
  const [selected, setSelected] = useState<AnimationComponent | null>(null);
  const [stats, setStats] = useState<StoredStats>(loadStats);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sortRef = useRef<HTMLDivElement>(null);

  // Searching or re-sorting starts back at the first page
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, sort]);

  // Close the sort dropdown on outside click
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const saveStats = (next: StoredStats) => {
    setStats(next);
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(next));
    } catch {
      /* storage full/blocked — counts just won't persist */
    }
  };

  const likesOf = (c: AnimationComponent) => c.likes + (stats[c.id]?.liked ? 1 : 0);
  const viewsOf = (c: AnimationComponent) => c.views + (stats[c.id]?.views ?? 0);
  const isLiked = (c: AnimationComponent) => !!stats[c.id]?.liked;

  const openComponent = (c: AnimationComponent) => {
    const entry = stats[c.id] ?? {};
    saveStats({ ...stats, [c.id]: { ...entry, views: (entry.views ?? 0) + 1 } });
    setSelected(c);
  };

  const toggleLike = (c: AnimationComponent) => {
    const entry = stats[c.id] ?? {};
    saveStats({ ...stats, [c.id]: { ...entry, liked: !entry.liked } });
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = COMPONENTS.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
    );
    return [...filtered].sort((a, b) => {
      if (sort === "views") return viewsOf(b) - viewsOf(a);
      if (sort === "likes") return likesOf(b) - likesOf(a);
      return b.addedAt.localeCompare(a.addedAt);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, sort, stats]);

  const activeSort = SORT_OPTIONS.find((o) => o.key === sort)!;

  return (
    <section
      id="library"
      className="relative z-20 -mt-28 px-4 pb-24 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Toolbar: search + sort */}
        <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <label className="liquid-glass flex w-full items-center gap-3 rounded-full px-5 py-3 sm:max-w-sm">
            <SearchIcon className="h-4 w-4 shrink-0 text-white/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search animations…"
              aria-label="Search animations"
              className="w-full bg-transparent font-body text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
          </label>

          {/* Sort dropdown */}
          <div ref={sortRef} className="relative self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setSortOpen((v) => !v)}
              aria-expanded={sortOpen}
              className="liquid-glass flex items-center gap-2 rounded-full px-5 py-3 font-body text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              <activeSort.icon className="h-4 w-4" aria-hidden="true" />
              {activeSort.label}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  sortOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`absolute right-0 top-full z-20 mt-2 w-48 origin-top-right rounded-2xl bg-[#151515] p-1.5 ring-1 ring-white/10 shadow-xl transition-all duration-300 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] ${
                sortOpen
                  ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-2 scale-95 opacity-0"
              }`}
            >
              {SORT_OPTIONS.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSort(key);
                    setSortOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-body text-sm transition-colors ${
                    sort === key
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                  {sort === key && (
                    <Check className="ml-auto h-4 w-4 text-[#7cff67]" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cards grid */}
        {visible.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.slice(0, visibleCount).map((c) => (
                <ComponentCard
                  key={c.id}
                  component={c}
                  likes={likesOf(c)}
                  views={viewsOf(c)}
                  liked={isLiked(c)}
                  onOpen={() => openComponent(c)}
                />
              ))}
            </div>

            {visible.length > visibleCount && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="liquid-glass group flex items-center gap-2 rounded-full px-7 py-3 font-body text-sm font-medium text-white/90 transition-colors hover:text-white"
                >
                  See more
                  <ChevronDown
                    className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-white/40">
                    ({visible.length - visibleCount})
                  </span>
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="mt-16 text-center font-secondary text-lg italic text-white/50">
            No animations match “{query}” — try another keyword.
          </p>
        )}
      </div>

      {/* Popup preview */}
      {selected && (
        <PreviewModal
          component={selected}
          likes={likesOf(selected)}
          views={viewsOf(selected)}
          liked={isLiked(selected)}
          onToggleLike={() => toggleLike(selected)}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
