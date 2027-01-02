import { Switch, Route, useLocation } from "wouter";
import { lazy, Suspense, type ComponentType } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/components/auth-provider";
import { AuthModalProvider } from "@/components/auth-modal";
import { GrudgePanelProvider, GrudgePanelTab } from "@/components/grudge-panel";
import Header from "@/components/header";
import Home from "@/pages/home";
import AuthPopup from "@/pages/auth-popup";
import AuthCallback from "@/pages/auth-callback";
import NotFound from "@/pages/not-found";

import AdminGuard from "@/components/admin-guard";
import AdminEntryButton from "@/components/admin-entry-button";
import { FleetConnectInit } from "@/components/fleet-connect-init";

// Each page loads when it is opened, so the home page stays light
const Login = lazy(() => import("@/pages/login"));
const AccountPage = lazy(() => import("@/pages/account"));
const LeaderboardsPage = lazy(() => import("@/pages/leaderboards"));
const PvpPage = lazy(() => import("@/pages/pvp"));
const CatalogPage = lazy(() => import("@/pages/catalog"));
const CloudPage = lazy(() => import("@/pages/cloud"));
const Scraping = lazy(() => import("@/pages/scraping"));
const Store = lazy(() => import("@/pages/store"));
const TowerDefense = lazy(() => import("@/pages/tower-defense"));
const TowerDefensePvP = lazy(() => import("@/pages/tower-defense-pvp"));
const Avernus3D = lazy(() => import("@/pages/avernus-3d"));
const RPGMakerStudio = lazy(() => import("@/pages/rpg-maker-studio"));
const Yahaha3DWorld = lazy(() => import("@/pages/yahaha-3d-world"));
const PuzzlePlatformer = lazy(() => import("@/pages/puzzle-platformer"));
const RealAssetBrowser = lazy(() => import("@/pages/real-asset-browser"));
const RealEngineManager = lazy(() => import("@/pages/real-engine-manager"));
const Advantage = lazy(() => import("@/pages/advantage"));
const SuperEngine = lazy(() => import("@/pages/super-engine"));
const GrudgeEditor = lazy(() => import("@/pages/grudge-editor"));
const EngineLauncher = lazy(() => import("@/pages/engine-launcher"));
const AssetStore = lazy(() => import("@/pages/asset-store"));
const CollaborationHub = lazy(() => import("@/pages/collaboration-hub"));
const AdvancedEngines = lazy(() => import("@/pages/advanced-engines"));
const AnalyticsDashboard = lazy(() => import("@/pages/analytics-dashboard"));
const DecaySurvival = lazy(() => import("@/pages/decay-survival"));
const Overdrive3D = lazy(() => import("@/pages/overdrive-3d"));
const AvernusArena = lazy(() => import("@/pages/avernus-arena"));
const Wargus = lazy(() => import("@/pages/wargus"));
const GameLibrary = lazy(() => import("@/pages/game-library"));
const GamePlayer = lazy(() => import("@/pages/game-player"));
const Chat = lazy(() => import("@/pages/chat"));
const AdminLogin = lazy(() => import("@/pages/admin-login"));
const SystemDevPage = lazy(() => import("@/pages/system-dev"));
const MageArena = lazy(() => import("@/pages/mage-arena"));
const GrudgeControllerDemo = lazy(() => import("@/pages/grudge-controller-demo"));
const GrudgeFishingPage = lazy(() => import("@/pages/grudge-fishing"));
const WargusDefault = lazy(() => import("@/pages/wargus-default"));
const AssetPipeline = lazy(() => import("@/pages/asset-pipeline"));
const CharacterViewerPage = lazy(() => import("@/pages/character-viewer"));
const CharacterRosterPage = lazy(() => import("@/pages/character-roster"));
const GameWeaponsLibraryPage = lazy(() => import("@/pages/game-weapons-library"));
const ConanInfoPage = lazy(() => import("@/pages/conan-info"));
const VoxelSandbox = lazy(() => import("@/pages/voxel-sandbox"));
const PolyFighter = lazy(() => import("@/pages/polyfighter"));
const TerraForge = lazy(() => import("@/pages/terraforge"));
const ForgeAccessPage = lazy(() => import("@/pages/forge-access"));
const GrudgeBrawl = lazy(() => import("@/pages/grudge-brawl"));

const withAdminGuard = (Component: ComponentType) => {
  return function GuardedComponent() {
    return (
      <AdminGuard>
        <Component />
      </AdminGuard>
    );
  };
};

function Router() {
  return (
    <Suspense fallback={<p role="status" className="p-10 text-center text-sm opacity-70">Loading…</p>}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/gs" component={Home} />
      <Route path="/home" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/account" component={AccountPage} />
      <Route path="/leaderboards" component={LeaderboardsPage} />
      <Route path="/pvp" component={PvpPage} />
      <Route path="/auth/popup" component={AuthPopup} />
      <Route path="/auth/callback" component={AuthCallback} />
      <Route path="/catalog" component={CatalogPage} />
      <Route path="/cloud" component={CloudPage} />
      <Route path="/games" component={GameLibrary} />
      <Route path="/game-library" component={GameLibrary} />
      <Route path="/play/fleet/:id" component={GamePlayer} />
      <Route path="/play/:id" component={GamePlayer} />
      <Route path="/forge" component={ForgeAccessPage} />
      <Route path="/studio-forge" component={ForgeAccessPage} />
      <Route path="/forge-access" component={ForgeAccessPage} />
      <Route path="/scraping" component={withAdminGuard(Scraping)} />
      <Route path="/store" component={Store} />
      <Route path="/tower-defense" component={TowerDefense} />
      <Route path="/tower-defense-pvp" component={TowerDefensePvP} />
      <Route path="/avernus-3d" component={Avernus3D} />
      <Route path="/rpg-maker-studio" component={RPGMakerStudio} />
      <Route path="/yahaha-3d-world" component={Yahaha3DWorld} />
      <Route path="/puzzle-platformer" component={PuzzlePlatformer} />
      <Route path="/real-asset-browser" component={withAdminGuard(RealAssetBrowser)} />
      <Route path="/real-engine-manager" component={withAdminGuard(RealEngineManager)} />
      <Route path="/advantage" component={Advantage} />
      <Route path="/super-engine" component={SuperEngine} />
      <Route path="/super-engine/:legacyId" component={SuperEngine} />
      <Route path="/grudge-editor" component={withAdminGuard(GrudgeEditor)} />
      <Route path="/engine-launcher" component={EngineLauncher} />
      <Route path="/asset-store" component={AssetStore} />
      <Route path="/collaboration-hub" component={withAdminGuard(CollaborationHub)} />
      <Route path="/advanced-engines" component={withAdminGuard(AdvancedEngines)} />
      <Route path="/analytics-dashboard" component={withAdminGuard(AnalyticsDashboard)} />
      <Route path="/decay-survival" component={DecaySurvival} />
      <Route path="/overdrive-racing" component={Overdrive3D} />
      <Route path="/overdrive-3d" component={Overdrive3D} />
      <Route path="/avernus-arena" component={AvernusArena} />
      <Route path="/wargus" component={Wargus} />
      <Route path="/default" component={WargusDefault} />
      <Route path="/chat" component={Chat} />
      <Route path="/mage-arena" component={MageArena} />
      {/* Edge redirect also in vercel.json — SPA bounce for client-side nav */}
      <Route path="/annihilate-demo">
        {() => {
          const q =
            typeof window !== "undefined" ? window.location.search || "" : "";
          window.location.replace(
            `https://open.grudge-studio.com/annihilate-demo${q}`,
          );
          return null;
        }}
      </Route>
      <Route path="/annihilate">
        {() => {
          const q =
            typeof window !== "undefined" ? window.location.search || "" : "";
          window.location.replace(
            `https://open.grudge-studio.com/annihilate-demo${q}`,
          );
          return null;
        }}
      </Route>
      <Route path="/grudge-controller" component={GrudgeControllerDemo} />
      <Route path="/grudge-fishing" component={GrudgeFishingPage} />
      <Route path="/asset-pipeline" component={withAdminGuard(AssetPipeline)} />
      <Route path="/admin-login" component={AdminLogin} />
      <Route path="/system-dev" component={SystemDevPage} />
      <Route path="/voxel-sandbox" component={VoxelSandbox} />
      <Route path="/polyfighter" component={PolyFighter} />
      <Route path="/terraforge" component={TerraForge} />
      <Route path="/grudge-brawl" component={GrudgeBrawl} />
      <Route path="/viewer" component={CharacterViewerPage} />
      <Route path="/roster" component={CharacterRosterPage} />
      <Route path="/game/weapons" component={GameWeaponsLibraryPage} />
      <Route path="/conan" component={ConanInfoPage} />
      {/* Planned titles — do not leave users on empty shells; bounce to live fleet */}
      <Route path="/starway-gruda">
        {() => {
          window.location.replace("https://play.grudge-studio.com");
          return null;
        }}
      </Route>
      <Route path="/rts-star-armada">
        {() => {
          window.location.replace("https://rts-grudge.vercel.app");
          return null;
        }}
      </Route>
      <Route path="/mech-armada">
        {() => {
          window.location.replace("https://mech-playground.vercel.app");
          return null;
        }}
      </Route>
      <Route path="/star-rts">
        {() => {
          window.location.replace("https://rts-grudge.vercel.app");
          return null;
        }}
      </Route>
      <Route path="/survival">
        {() => {
          window.location.replace("https://grudges.grudge-studio.com");
          return null;
        }}
      </Route>
      {/* Common dead paths → live surfaces */}
      <Route path="/library">
        {() => {
          window.location.replace("/games");
          return null;
        }}
      </Route>
      <Route path="/warlords">
        {() => {
          window.location.replace("https://grudgewarlords.com");
          return null;
        }}
      </Route>
      <Route path="/arena">
        {() => {
          window.location.replace("https://arena.grudge-studio.com");
          return null;
        }}
      </Route>
      <Route path="/profile">
        {() => {
          window.location.replace("/account");
          return null;
        }}
      </Route>
      <Route path="/settings">
        {() => {
          window.location.replace("/account");
          return null;
        }}
      </Route>
      <Route path="/leaderboard">
        {() => {
          window.location.replace("/leaderboards");
          return null;
        }}
      </Route>
      <Route component={NotFound} />
    </Switch>
    </Suspense>
  );
}

function AppShell() {
  const [location] = useLocation();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const isViewerHost =
    hostname === "character.grudge-studio.com" ||
    hostname === "characters.grudge-studio.com" ||
    hostname === "grudge6.grudge-studio.com";
  const isConanHost =
    hostname === "conan.grudge-studio.com";
  const isViewerRoute =
    location === "/viewer" || location.startsWith("/viewer?") ||
    location === "/roster" || location.startsWith("/roster?") ||
    location === "/game/weapons" || location.startsWith("/game/weapons?") ||
    location === "/conan" || location.startsWith("/conan?");
  const isSuperEngineRoute =
    location === "/super-engine" ||
    location.startsWith("/super-engine?") ||
    location.startsWith("/super-engine/");
  const isForgeGameRoute =
    isSuperEngineRoute ||
    location === "/voxel-sandbox" || location.startsWith("/voxel-sandbox?") ||
    location === "/polyfighter" || location.startsWith("/polyfighter?") ||
    location === "/terraforge" || location.startsWith("/terraforge?") ||
    location === "/grudge-brawl" || location.startsWith("/grudge-brawl?") ||
    location === "/overdrive-racing" || location.startsWith("/overdrive-racing?") ||
    location === "/overdrive-3d" || location.startsWith("/overdrive-3d?") ||
    location === "/annihilate-demo" || location.startsWith("/annihilate-demo?") ||
    location === "/grudge-controller" || location.startsWith("/grudge-controller?");
  const isPortalEmbed =
    typeof window !== "undefined" &&
    (window.self !== window.top ||
      new URLSearchParams(window.location.search).get("embed") === "1");
  const minimalChrome = isViewerHost || isConanHost || isViewerRoute || isForgeGameRoute || isPortalEmbed;

  return (
    <TooltipProvider>
      <Toaster />
      {!minimalChrome && <Header />}
      <Router />
      {!minimalChrome && (
        <>
          <GrudgePanelTab />
          <AdminEntryButton />
          {/* Pill only on portal chrome — not over full-screen forge/game canvases */}
          <FleetConnectInit />
        </>
      )}
    </TooltipProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AuthModalProvider>
          <GrudgePanelProvider>
            <AppShell />
          </GrudgePanelProvider>
        </AuthModalProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
