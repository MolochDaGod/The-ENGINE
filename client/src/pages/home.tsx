import React, { useState } from "react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Anchor, ArrowUpRight, Bot, Boxes, ChevronLeft, ChevronRight, Download, ExternalLink, Flame, Gamepad, LayoutDashboard, Rocket, Sparkles, Swords } from "lucide-react";
import { useAuthModal } from "@/components/auth-modal";

const SPAWN_WARLORDS = "https://www.spawn.co/@racalvin/grudge-warlords";
const SPAWN_AGENT = "https://spawn.grudge-studio.com";
const SPAWN_AGENT_EXE = "https://github.com/MolochDaGod/spawn-agent-worker/releases/latest/download/SpawnAgentWorker.exe";
const PLAY_NOW = [
  { name: "Spawn Warlords", href: "https://www.spawn.co/@racalvin/grudge-warlords" },
  { name: "Grudge Open", href: "https://open.grudge-studio.com" },
  { name: "GRUDOX", href: "https://grudox.grudge-studio.com" },
  { name: "Mine-Loader", href: "https://mineloader.grudge-studio.com" },
  { name: "Nexus Nemesis", href: "https://nemesis.grudge-studio.com" },
];
const DISCORD_URL = (import.meta.env.VITE_DISCORD_URL as string | undefined) ?? "https://discord.gg/grudge";
import grudgeLogo from "@assets/grudge-logo.webp";
import homeBg from "@assets/home-bg.webp";
import {
  featuredProducts,
  portalStats,
  studioProducts,
} from "@/data/portalProducts";
import { EraCarousel } from "@/components/era-carousel";
import { ProductCard } from "@/components/product-card";
import { ArcadeCard } from "@/components/arcade-card";
import { useArcade, type ArcadeGame } from "@/data/arcade";
import { WarlordsHeroCards } from "@/components/warlords-hero-cards";

const statusClasses: Record<string, string> = {
  live: "bg-[hsl(120,60%,50%)]/15 text-[hsl(120,60%,60%)] border-[hsl(120,60%,50%)]/30",
  planned: "bg-[hsl(43,85%,55%)]/15 text-[hsl(43,85%,55%)] border-[hsl(43,85%,55%)]/30",
  beta: "bg-[hsl(280,70%,60%)]/15 text-[hsl(280,70%,70%)] border-[hsl(280,70%,60%)]/30",
  admin: "bg-[hsl(0,60%,55%)]/15 text-[hsl(0,70%,70%)] border-[hsl(0,60%,55%)]/30",
};



const studioPrinciples = [
  {
    title: "One account",
    description: "Grudge ID should be the front door to every product in the ecosystem.",
    icon: Sparkles,
  },
  {
    title: "Client-first",
    description: "The main portal should help players choose products and sessions, not drop them into the wrong app.",
    icon: Rocket,
  },
  {
    title: "Live operations",
    description: "Dashboard, AI, assets, and launcher status should be visible from the same shell.",
    icon: LayoutDashboard,
  },
];

type EraKey = "warlords" | "nexus" | "voxel" | "armada";

const ERAS: { key: EraKey; name: string; tagline: string; description: string; icon: typeof Swords; bgImage: string; accent: string; accentBorder: string }[] = [
  {
    key: "warlords",
    name: "Warlords",
    tagline: "Medieval and fantasy",
    description: "Make a character, learn a craft and pick a faction. Swords, bows, magic and islands to fight over.",
    icon: Swords,
    bgImage: "/assets/eras/warlords.webp",
    accent: "hsl(43,85%,55%)",
    accentBorder: "hsl(43,60%,30%)",
  },
  {
    key: "nexus",
    name: "Nexus",
    tagline: "Today up to the year 2200",
    description: "Skate parks, golf, races, card games and survival. The newest and the strangest games are here.",
    icon: Flame,
    bgImage: "/assets/eras/nexus.webp",
    accent: "hsl(0,70%,55%)",
    accentBorder: "hsl(0,60%,35%)",
  },
  {
    key: "voxel",
    name: "Voxel",
    tagline: "Worlds to build and script",
    description: "Build it, change it and share it. Game boxes, terrain and survival worlds you can make your own.",
    icon: Boxes,
    bgImage: "/assets/eras/voxel.webp",
    accent: "hsl(110,50%,55%)",
    accentBorder: "hsl(110,40%,30%)",
  },
  {
    key: "armada",
    name: "Armada",
    tagline: "Deep space and deep fantasy",
    description: "Starships, mechs and older things. Command a fleet, or hatch as a dinosaur and grow.",
    icon: Anchor,
    bgImage: "/assets/eras/armada.webp",
    accent: "hsl(200,70%,55%)",
    accentBorder: "hsl(200,60%,30%)",
  },
];

// The games shown big at the top. All of them come from the arcade's list.
const FEATURED = ["grudge-warlords", "armada", "betta-warlords-abyssia", "spawn-skate", "pirate-king-cloud-tide", "grudge-lords"];

function FeaturedCarousel() {
  const { games, eras } = useArcade();
  const [idx, setIdx] = useState(0);
  const items = FEATURED.map((id) => games.find((g) => g.id === id)).filter((g): g is ArcadeGame => !!g);
  const current = items[idx % (items.length || 1)];
  if (!current) return null;

  const step = (n: number) => setIdx((i) => (i + n + items.length) % items.length);
  const arrow = "w-10 h-10 rounded-full border border-[hsl(43,60%,30%)]/60 flex items-center justify-center text-[hsl(45,30%,90%)] hover:border-[hsl(43,85%,55%)] transition-all";

  return (
    <section aria-label="Featured games" className="relative rounded-xl overflow-hidden border-2 border-[hsl(43,60%,30%)]/40 mt-8">
      <img src={current.picture} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
      <div className="relative z-10 p-6 sm:p-8 min-h-[220px] flex flex-col justify-between gap-5">
        <div>
          <h2 className="text-2xl font-heading gold-text" style={{ WebkitTextFillColor: "unset" }}>{current.name}</h2>
          <p className="text-sm text-[hsl(45,15%,85%)] font-body max-w-xl mt-2">{current.short}</p>
          <p className="text-xs text-[hsl(45,15%,70%)] font-body mt-2">{[current.era ? eras[current.era].name : "", ...current.genre.slice(0, 2)].filter(Boolean).join(" · ")}</p>
        </div>
        <div className="flex items-center justify-between">
          <Button asChild size="sm" className="gilded-button">
            <a href={current.play}><ArrowUpRight className="w-4 h-4 mr-1" /> Play now</a>
          </Button>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous game" onClick={() => step(-1)} className={arrow}><ChevronLeft className="w-4 h-4" /></button>
            <button type="button" aria-label="Next game" onClick={() => step(1)} className={arrow}><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function EraSection({ era }: { era: typeof ERAS[number] }) {
  const all = useArcade().games.filter((g) => g.era === era.key);
  const shown = all.slice(0, 6);

  return (
    <section
      id={era.key}
      className="relative py-16 overflow-hidden border-t border-[hsl(43,60%,30%)]/20"
    >
      <div className="absolute inset-0 z-0">
        <img src={era.bgImage} alt="" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(225,30%,6%)]/95 via-[hsl(225,30%,6%)]/85 to-[hsl(225,30%,6%)]/70" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-8">
          <div className="lg:w-2/5">
            <div className="flex items-center gap-3 mb-4">
              <era.icon className="w-7 h-7" style={{ color: era.accent }} />
              <h2 className="text-3xl font-heading" style={{ color: era.accent, WebkitTextFillColor: "unset" }}>
                {era.name}
              </h2>
            </div>
            <p className="text-[hsl(45,15%,70%)] font-body leading-relaxed">
              {era.description}
            </p>
            {era.key === "warlords" && <WarlordsHeroCards />}
          </div>
          <div className="lg:w-3/5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {shown.map((game) => <ArcadeCard key={game.id} game={game} />)}
            </div>
            {all.length > shown.length && (
              <Link href={`/games?era=${era.key}`} className="inline-block mt-5 text-sm text-[hsl(43,85%,55%)] hover:underline font-body">
                See all {all.length} {era.name} games
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { open: openAuth } = useAuthModal();
  const [activeEra, setActiveEra] = useState<EraKey>("warlords");

  return (
    <div className="min-h-screen relative">
      <div
        className="fixed inset-0 z-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${homeBg})`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-[hsl(225,30%,6%)]/80 via-transparent to-[hsl(225,30%,6%)]/90 pointer-events-none" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(225,35%,12%)] via-[hsl(225,30%,8%)] to-[hsl(225,30%,6%)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 25% 25%, hsl(43,85%,55%) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-4 mb-6">
            <img src={grudgeLogo} alt="Grudge Studio" className="w-14 h-14 rounded-full ring-2 ring-[hsl(43,85%,55%)]/30" />
            <div>
              <h1 className="text-3xl md:text-5xl font-heading" style={{ WebkitTextFillColor: "unset" }}>
                <span className="gold-text">Grudge Studio</span>
              </h1>
              <p className="text-sm text-[hsl(45,15%,60%)] font-body mt-1">Four eras. One account. Free in your browser.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {PLAY_NOW.map((game) => (
              <a
                key={game.href}
                href={game.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full text-xs font-medium border border-[hsl(43,60%,30%)]/50 text-[hsl(45,30%,90%)] no-underline hover:border-[hsl(43,85%,55%)] hover:text-[hsl(43,85%,55%)]"
              >
                {game.name}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-4">
  <a href={ SPAWN_WARLORDS } target = "_blank" rel = "noopener noreferrer" >
    <Button className="gilded-button" >
      <Swords className="w-4 h-4 mr-2" /> Play Spawn Warlords
        < ExternalLink className = "w-3.5 h-3.5 ml-1.5 opacity-70" />
          </Button>
  </a>
  <Link href="/games">
              <Button variant="outline" className="border-[hsl(43,60%,30%)] text-[hsl(45,30%,90%)] hover:bg-[hsl(225,25%,16%)]">
  <Gamepad className="w-4 h-4 mr-2" /> Browse Games
              </Button>
  </Link>
  <Button
variant="ghost"
className="text-[hsl(45,15%,70%)] hover:text-[hsl(43,85%,55%)]"
onClick={() => openAuth({ initialTab: 'signin', reason: 'Sign in to access all Grudge Studio products.' })}
            >
  <Sparkles className="w-4 h-4 mr-2" /> Sign In with Grudge ID
    </Button>
          </div>

          <div className="mt-8">
            <EraCarousel
              eras={ERAS}
              activeKey={activeEra}
              setActiveKey={(k: string) => setActiveEra(k as EraKey)}
            />
          </div>

          {/* Featured live games carousel */}
          <FeaturedCarousel />
        </div>
      </section>

      {/* Spawn Agent Worker: in the browser, or the Windows app */}
      <section id="spawn-agent" aria-labelledby="spawn-agent-title" className="relative py-12 border-t border-[hsl(43,60%,30%)]/20">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fantasy-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
            <img src="https://spawn.grudge-studio.com/icon-192.png" alt="" width={72} height={72} className="w-[72px] h-[72px] rounded-full flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h2 id="spawn-agent-title" className="text-2xl font-heading text-[hsl(45,30%,92%)]" style={{ WebkitTextFillColor: "unset" }}>Free AI agents for your Spawn games</h2>
              <p className="text-[hsl(45,15%,70%)] mt-2 font-body max-w-2xl">
                Your agent reads reviews, plays your game to find problems and drafts replies. You press the button before anything goes public.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="gilded-button">
                <a href={SPAWN_AGENT} target="_blank" rel="noopener noreferrer"><Bot className="w-4 h-4 mr-2" /> Open in your browser</a>
              </Button>
              <Button asChild variant="outline" className="border-[hsl(43,60%,30%)] text-[hsl(45,30%,90%)] hover:bg-[hsl(225,25%,16%)]">
                <a href={SPAWN_AGENT_EXE}><Download className="w-4 h-4 mr-2" /> Download for Windows</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-8 border-y border-[hsl(43,60%,30%)]/20 relative overflow-hidden" style={{ background: "hsl(225,30%,7%)" }}>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { label: "Games", value: String(useArcade().games.length), icon: Gamepad },
              { label: "Live", value: portalStats.live.toString(), icon: Sparkles },
              { label: "Eras", value: "4", icon: Swords },
              { label: "Multiplayer", value: portalStats.multiplayer.toString(), icon: Flame },
              { label: "Auth-linked", value: portalStats.authRequired.toString(), icon: LayoutDashboard },
            ].map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg stone-panel mb-2 group-hover:animate-gem-glow transition-all">
                  <stat.icon className="w-5 h-5 text-[hsl(43,85%,55%)]" />
                </div>
                <div className="text-xl font-heading gold-text font-bold">{stat.value}</div>
                <div className="text-xs text-[hsl(45,15%,60%)] mt-1 font-body">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Era sections */}
      {ERAS.map((era) => (
        <EraSection key={era.key} era={era} />
      ))}

      {/* Featured / all products */}
      <section id="products" className="relative py-16 border-t border-[hsl(43,60%,30%)]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Badge className="mb-3 bg-[hsl(43,85%,55%)]/10 text-[hsl(43,85%,55%)] border border-[hsl(43,60%,30%)]/40">All Products</Badge>
            <h2 className="text-3xl font-heading text-[hsl(45,30%,92%)]" style={{ WebkitTextFillColor: "unset" }}>Everything in the ecosystem</h2>
            <p className="text-[hsl(45,15%,60%)] mt-2 font-body max-w-3xl">
              Launcher, dashboard, AI hub, and studio tools — all discoverable from the same front door.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="studio" className="relative py-16 border-t border-[hsl(43,60%,30%)]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8">
            <div>
              <Badge className="mb-3 bg-[hsl(280,70%,60%)]/10 text-[hsl(280,70%,70%)] border border-[hsl(280,70%,60%)]/30">Studio</Badge>
              <h2 className="text-3xl font-heading text-[hsl(45,30%,92%)]" style={{ WebkitTextFillColor: "unset" }}>Studio tools and operations</h2>
              <p className="text-[hsl(45,15%,60%)] mt-2 font-body max-w-3xl">
                These surfaces support the ecosystem itself: ops, assets, AI, and legacy editor tooling while the launcher/client direction is brought online.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
                {studioProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>

            <div className="fantasy-panel p-6 h-fit">
              <Badge className="mb-4 bg-[hsl(43,85%,55%)]/10 text-[hsl(43,85%,55%)] border border-[hsl(43,60%,30%)]/40">Mission Direction</Badge>
              <div className="space-y-4">
                {studioPrinciples.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg stone-panel flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[hsl(43,85%,55%)]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[hsl(45,30%,92%)]">{item.title}</div>
                      <p className="text-xs text-[hsl(45,15%,60%)] mt-1 font-body">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-[hsl(43,60%,30%)]/20">
                <a href="https://dash.grudge-studio.com" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full gilded-button">
                    <LayoutDashboard className="w-4 h-4 mr-2" /> Open Dashboard
                  </Button>
                </a>
                <a href="https://ai.grudge-studio.com" target="_blank" rel="noopener noreferrer" className="block mt-3">
                  <Button variant="outline" className="w-full border-[hsl(43,60%,30%)] text-[hsl(45,30%,90%)] hover:bg-[hsl(225,25%,16%)]">
                    <Bot className="w-4 h-4 mr-2" /> Open AI Hub
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
