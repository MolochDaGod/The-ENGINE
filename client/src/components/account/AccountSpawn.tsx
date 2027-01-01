// Account page "Spawn" tab: the player's Spawn ID, every character on the account, records and our Spawn games.
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { GAME_DATA_ORIGIN } from "@/lib/api-config";

const ID = "https://id.grudge-studio.com";

type Me = { grudgeId?: string; id?: string; spawnUserId?: string | null; spawnUsername?: string | null };
type Hero = { id: string; name?: string; level?: number; classId?: string; raceId?: string; gameEra?: string };
type Game = { id: string; title: string; year: string; href: string; image: string; category: string };
type Score = { id: number; score: number; gameTitle: string; isPersonalBest: boolean; isGlobalRecord: boolean };

const token = () =>
  localStorage.getItem("grudge_auth_token") || localStorage.getItem("grudge.open.token") || localStorage.getItem("sso_token") || "";

async function getJSON(url: string, init?: RequestInit) {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
const signed = () => ({ headers: { Authorization: `Bearer ${token()}` } });

const panel = "fantasy-panel p-5 space-y-3";
const title = "font-heading text-base text-[hsl(45,30%,92%)]";
const muted = "text-xs text-[hsl(45,15%,60%)] font-body break-all";

export default function AccountSpawn() {
  const me = useQuery<Me>({ queryKey: ["grudge-id-me"], queryFn: () => getJSON(`${ID}/api/auth/me`, signed()) });
  const heroes = useQuery<Hero[]>({
    queryKey: ["all-characters"],
    queryFn: async () => {
      const data = await getJSON(`${GAME_DATA_ORIGIN.replace(/\/$/, "")}/api/characters`, signed());
      return Array.isArray(data) ? data : data.characters || [];
    },
  });
  const scores = useQuery<Score[]>({ queryKey: ["spawn-tab-records"], queryFn: () => getJSON("/api/me/scores?limit=50", { credentials: "include" }) });
  const games = useQuery<Game[]>({
    queryKey: ["arcade-catalog"],
    queryFn: async () => (await getJSON("https://tv.grudge-studio.com/catalog.json")).titles.filter((g: Game) => g.category === "game"),
  });

  const u = me.data;
  const handle = u?.spawnUsername || "";
  const mine = (g: Game) => !!handle && g.year.toLowerCase() === `@${handle}`.toLowerCase();
  const list = [...(games.data || [])].sort((a, b) => Number(mine(b)) - Number(mine(a)));
  const records = (scores.data || []).filter((s) => s.isPersonalBest || s.isGlobalRecord);

  return (
    <div className="space-y-6">
      <section className={panel}>
        <h3 className={title}>Spawn account</h3>
        {me.isError ? (
          <p className={muted}>Could not read your Grudge ID. Sign out and sign in again.</p>
        ) : !u ? (
          <p className={muted}>Loading…</p>
        ) : (
          <>
            <p className={muted}>Grudge ID {u.grudgeId} · UUID {u.id}</p>
            {u.spawnUserId ? (
              <>
                <p className="text-sm">Spawn ID connected: <b>@{handle || u.spawnUserId}</b></p>
                <p className={muted}>Spawn user {u.spawnUserId}</p>
                {handle && <a href={`https://www.spawn.co/@${handle}`} target="_blank" rel="noopener"><Button size="sm" className="gilded-button">Spawn profile</Button></a>}
              </>
            ) : (
              <>
                <p className="text-sm">No Spawn ID connected yet.</p>
                <a href={`${ID}/account`} target="_blank" rel="noopener"><Button size="sm" className="gilded-button">Connect Spawn ID</Button></a>
              </>
            )}
          </>
        )}
      </section>

      <section className={panel}>
        <h3 className={title}>All characters</h3>
        {heroes.isError ? <p className={muted}>Characters could not be loaded.</p> : !heroes.data ? <p className={muted}>Loading…</p> : !heroes.data.length ? <p className={muted}>No characters yet.</p> : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {heroes.data.map((h) => (
              <li key={h.id} className="p-2.5 rounded border border-[hsl(43,60%,30%)]/20">
                <div className="text-sm">{h.name || "Hero"}{h.level ? ` · Lv${h.level}` : ""}</div>
                <div className={muted}>{[h.gameEra, h.raceId, h.classId].filter(Boolean).join(" · ")}</div>
                <div className={muted}>UUID {h.id}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={panel}>
        <h3 className={title}>Records</h3>
        {!records.length ? <p className={muted}>No personal bests or world records yet.</p> : (
          <ul className="space-y-1">
            {records.map((s) => (
              <li key={s.id} className="text-sm flex justify-between gap-2">
                <span>{s.gameTitle}{s.isGlobalRecord ? " · World record" : " · Personal best"}</span>
                <span className="gold-text">{s.score.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={panel}>
        <h3 className={title}>Grudge games on Spawn</h3>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
          {list.map((g) => (
            <a key={g.id} href={g.href} target="_blank" rel="noopener" className="rounded overflow-hidden border border-[hsl(43,60%,30%)]/25 hover:rune-glow">
              <img src={g.image} alt="" loading="lazy" className="w-full aspect-video object-cover" />
              <div className="p-2">
                <div className="text-xs font-heading truncate">{g.title}</div>
                <div className="text-[10px] text-[hsl(45,15%,55%)]">{mine(g) ? "Your game" : g.year}</div>
              </div>
            </a>
          ))}
        </div>
        {!list.length && <a className="text-sm underline" href="https://games.grudge-studio.com">Open the arcade</a>}
      </section>
    </div>
  );
}
