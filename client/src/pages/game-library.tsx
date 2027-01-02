import { useMemo, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ArcadeCard } from "@/components/arcade-card";
import { useArcade, type ArcadeEra } from "@/data/arcade";

/** Every Grudge Studio game, from the arcade's own list. */
export default function GameLibrary() {
  const { games, eras } = useArcade();
  // The address holds the era, so menu links, the back button and shared links all show the right games
  const wanted = new URLSearchParams(useSearch()).get("era") ?? "";
  const era: ArcadeEra | "" = Object.keys(eras).includes(wanted) ? (wanted as ArcadeEra) : "";
  const [, go] = useLocation();
  const setEra = (e: ArcadeEra | "") => go(e ? `/games?era=${e}` : "/games", { replace: true });
  const [find, setFind] = useState("");

  const shown = useMemo(() => {
    const q = find.trim().toLowerCase();
    return games.filter((g) => (!era || g.era === era) && (!q || `${g.name} ${g.short} ${g.genre.join(" ")} ${g.owner}`.toLowerCase().includes(q)));
  }, [games, era, find]);

  const chip = (key: ArcadeEra | "", label: string, n: number) => (
    <button
      key={key}
      type="button"
      aria-pressed={era === key}
      onClick={() => setEra(key)}
      className={`min-h-[40px] px-4 rounded-full text-sm border transition-colors ${era === key
        ? "bg-[hsl(43,85%,55%)] text-[hsl(225,30%,8%)] border-[hsl(43,85%,55%)]"
        : "border-[hsl(43,60%,30%)]/50 text-[hsl(45,30%,90%)] hover:border-[hsl(43,85%,55%)]"}`}
    >
      {label} <span className="opacity-70">{n}</span>
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading gold-text" style={{ WebkitTextFillColor: "unset" }}>Games</h1>
          <p className="text-[hsl(45,15%,70%)] font-body mt-1">{games.length} games to play free in your browser.</p>
        </div>
        <Input aria-label="Search games" placeholder="Search games" value={find} onChange={(e) => setFind(e.target.value)} className="md:w-72" />
      </div>
      <div className="flex flex-wrap gap-2 mt-6" role="group" aria-label="Era">
        {chip("", "All", games.length)}
        {(Object.keys(eras) as ArcadeEra[]).map((k) => chip(k, eras[k].name, games.filter((g) => g.era === k).length))}
      </div>
      {era && eras[era] && <p className="text-sm text-[hsl(45,15%,70%)] font-body mt-3">{eras[era].about}.</p>}
      {shown.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6">
          {shown.map((g) => <ArcadeCard key={g.id} game={g} era={g.era ? eras[g.era].name : undefined} />)}
        </div>
      ) : (
        <p className="text-[hsl(45,15%,70%)] font-body mt-10" role="status">No games match that.</p>
      )}
      <p className="mt-10 text-sm font-body">
        <a href="https://games.grudge-studio.com" className="text-[hsl(43,85%,55%)] hover:underline inline-flex items-center gap-1">
          Open the arcade for trailers, moments and the live stream <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </p>
    </div>
  );
}
