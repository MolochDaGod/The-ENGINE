/**
 * The studio's games. One list for every site: https://games.grudge-studio.com/games.json
 * arcadeGames.json is a copy for the first paint. Refresh it with: npm run games:refresh
 */
import { useQuery } from "@tanstack/react-query";
import saved from "./arcadeGames.json";

export type ArcadeEra = "warlords" | "nexus" | "voxel" | "armada";

export interface ArcadeGame {
  id: string;
  name: string;
  short: string;
  era: ArcadeEra | null;
  genre: string[];
  owner: string;
  /** @owner/slug on Spawn. Can change. */
  address: string;
  appId: string | null;
  /** UUID of the world on Spawn. Use this to tell games apart. */
  worldId: string | null;
  adult: boolean;
  picture: string;
  play: string;
  spawn: string;
}

export interface ArcadeList {
  eras: Record<ArcadeEra, { name: string; about: string }>;
  games: ArcadeGame[];
}

const LIST = "https://games.grudge-studio.com/games.json";

export function useArcade(): ArcadeList {
  const { data } = useQuery<ArcadeList>({
    queryKey: [LIST],
    queryFn: async () => {
      const r = await fetch(LIST);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const list = (await r.json()) as ArcadeList;
      if (!Array.isArray(list.games) || !list.games.length) throw new Error("empty list");
      return list;
    },
    staleTime: 10 * 60_000,
    retry: 1,
  });
  return data ?? (saved as unknown as ArcadeList);
}
