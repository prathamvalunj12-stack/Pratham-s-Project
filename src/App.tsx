import React from 'react';
import { AniDexProvider, useAniDex } from './context/AniDexContext';
import { Navbar } from './components/Navbar';
import { CameraModal } from './components/CameraModal';
import { SpeciesDetailModal } from './components/SpeciesDetailModal';

// Views
import { ExploreMapView } from './views/ExploreMapView';
import { CollectionPokedexView } from './views/CollectionPokedexView';
import { MissionsView } from './views/MissionsView';
import { LeaderboardView } from './views/LeaderboardView';
import { ThinkingDetectiveView } from './views/ThinkingDetectiveView';
import { ConservationNewsView } from './views/ConservationNewsView';
import { ParentDashboardView } from './views/ParentDashboardView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { ShieldAlert, Sparkles, HeartHandshake, Leaf, Trees } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab } = useAniDex();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {activeTab === 'explore_map' && <ExploreMapView />}
      {activeTab === 'collection_pokedex' && <CollectionPokedexView />}
      {activeTab === 'missions' && <MissionsView />}
      {activeTab === 'leaderboard' && <LeaderboardView />}
      {activeTab === 'thinking_detective' && <ThinkingDetectiveView />}
      {activeTab === 'conservation_news' && <ConservationNewsView />}
      {activeTab === 'parent_dashboard' && <ParentDashboardView />}
      {activeTab === 'admin_dashboard' && <AdminDashboardView />}
    </main>
  );
};

export default function App() {
  return (
    <AniDexProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
        <Navbar />
        <MainContent />
        <CameraModal />
        <SpeciesDetailModal />

        {/* Global Footer */}
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-800 text-emerald-400 border border-slate-700 flex items-center justify-center font-bold text-sm">
                <span>🐾</span>
              </div>
              <div>
                <span className="font-bold text-slate-200 text-sm">AniDEX • Real-World Pokédex</span>
                <p className="text-xs text-slate-400">Connecting youth exploration with real tree planting & conservation.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-300">
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60">
                <Trees className="w-3.5 h-3.5 text-emerald-400" />
                <span>Partner NGOs: One Tree Planted & WWF</span>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700/60">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Powered by Gemini AI</span>
              </span>
            </div>

            <div className="text-center md:text-right text-xs text-slate-500">
              © 2026 AniDEX Initiative. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </AniDexProvider>
  );
}
