import type { ArcadeGame } from "@/data/arcade";

/** One game: its picture, name and what it is. Opens its page in the arcade. */
export function ArcadeCard({ game, era }: { game: ArcadeGame; era?: string }) {
  return (
    <a
      href={game.play}
      className="fantasy-panel overflow-hidden flex flex-col no-underline hover:rune-glow transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[hsl(43,85%,55%)]"
    >
      <img src={game.picture} alt="" width={960} height={451} loading="lazy" decoding="async" className="w-full h-auto aspect-[960/451] object-cover bg-[hsl(225,25%,12%)]" />
      <div className="p-4 flex-1">
        <h3 className="font-heading text-base text-[hsl(45,30%,92%)]" style={{ WebkitTextFillColor: "unset" }}>{game.name}</h3>
        <p className="text-sm text-[hsl(45,15%,70%)] font-body mt-1 line-clamp-2">{game.short}</p>
        <p className="text-xs text-[hsl(45,15%,60%)] font-body mt-2">{[era, ...game.genre.slice(0, 2), game.adult ? "18+" : ""].filter(Boolean).join(" · ")}</p>
      </div>
    </a>
  );
}
