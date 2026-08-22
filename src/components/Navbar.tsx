import React from 'react';
import { useAniDex, ActiveTab } from '../context/AniDexContext';
import { UserRole } from '../types/anidex';
import { 
  Camera, 
  ShieldCheck, 
  Settings, 
  Sparkles, 
  Compass, 
  BookOpen, 
  Target, 
  Trophy, 
  Volume2, 
  VolumeX, 
  Newspaper,
  BrainCircuit,
  Leaf
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    userRole, 
    setUserRole, 
    userProfile, 
    setIsCameraOpen, 
    isMuted, 
    toggleMute 
  } = useAniDex();

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; role?: UserRole }[] = [
    { id: 'explore_map', label: 'Biodiversity Map', icon: <Compass className="w-4 h-4" /> },
    { id: 'collection_pokedex', label: 'AniDEX Pokédex', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'missions', label: 'Daily AI Missions', icon: <Target className="w-4 h-4" /> },
    { id: 'leaderboard', label: 'Diversity Leaderboard', icon: <Trophy className="w-4 h-4" /> },
    { id: 'thinking_detective', label: 'AI Bio-Detective', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'conservation_news', label: 'Eco News & BioBlitz', icon: <Newspaper className="w-4 h-4" /> },
    { id: 'parent_dashboard', label: 'Parent Dashboard', icon: <ShieldCheck className="w-4 h-4" />, role: 'parent' },
    { id: 'admin_dashboard', label: 'Admin Portal', icon: <Settings className="w-4 h-4" />, role: 'admin' },
  ];

  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
    if (role === 'parent') setActiveTab('parent_dashboard');
    else if (role === 'admin') setActiveTab('admin_dashboard');
    else setActiveTab('explore_map');
  };

  const xpPercentage = Math.min(100, Math.floor((userProfile.currentXp / userProfile.nextLevelXp) * 100));

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar with Branding, Role Switcher, and Rewards */}
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('explore_map')}>
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-xl group-hover:scale-105 transition-transform">
              <span>🐾</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  AniDEX
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                  Pokédex
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Explore real wildlife & biodiversity
              </p>
            </div>
          </div>

          {/* Role Switcher Pill */}
          <div className="hidden md:flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 text-xs font-semibold">
            <button
              onClick={() => handleRoleChange('child')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                userRole === 'child'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>🎒</span>
              <span>Explorer</span>
            </button>
            <button
              onClick={() => handleRoleChange('parent')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                userRole === 'parent'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Parent</span>
            </button>
            <button
              onClick={() => handleRoleChange('admin')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                userRole === 'admin'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Settings className="w-3.5 h-3.5 text-indigo-300" />
              <span>Admin</span>
            </button>
          </div>

          {/* User Stats & Action Button */}
          <div className="flex items-center gap-3">
            {/* EcoPoints Badge */}
            <div 
              onClick={() => setActiveTab('parent_dashboard')}
              className="flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-3 py-1.5 rounded-xl cursor-pointer transition-all"
              title="Redeem EcoPoints for real-world tree plantations"
            >
              <Leaf className="w-4 h-4 text-amber-400" />
              <span className="font-extrabold text-sm text-amber-300">{userProfile.ecoPoints}</span>
              <span className="text-xs text-amber-300/80 font-medium hidden sm:inline">EcoPoints</span>
            </div>

            {/* Level & XP Progress (for Child) */}
            {userRole === 'child' && (
              <div className="hidden sm:flex flex-col items-end bg-slate-800/60 px-3 py-1 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-1 text-xs font-bold text-slate-200">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Level {userProfile.level}</span>
                  <span className="text-[10px] text-slate-400 font-normal">({userProfile.currentXp}/{userProfile.nextLevelXp} XP)</span>
                </div>
                <div className="w-20 bg-slate-900 h-1.5 rounded-full overflow-hidden mt-1 border border-slate-800">
                  <div 
                    className="bg-emerald-500 h-full transition-all duration-500" 
                    style={{ width: `${xpPercentage}%` }}
                  />
                </div>
              </div>
            )}

            {/* Audio Toggle */}
            <button
              onClick={toggleMute}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-all"
              title={isMuted ? 'Unmute Audio Sound Effects' : 'Mute Audio Sound Effects'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Open Scanner Camera Button */}
            <button
              onClick={() => setIsCameraOpen(true)}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl shadow-md transition-all active:scale-95 text-xs sm:text-sm"
            >
              <Camera className="w-4 h-4" />
              <span className="hidden sm:inline">Scan Wildlife</span>
            </button>
          </div>
        </div>

        {/* Mobile Role Switcher */}
        <div className="flex md:hidden items-center justify-center gap-2 py-2 border-t border-slate-800 text-xs font-medium">
          <button
            onClick={() => handleRoleChange('child')}
            className={`px-3 py-1 rounded-lg ${userRole === 'child' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400'}`}
          >
            🎒 Explorer
          </button>
          <button
            onClick={() => handleRoleChange('parent')}
            className={`px-3 py-1 rounded-lg ${userRole === 'parent' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400'}`}
          >
            🛡️ Parent
          </button>
          <button
            onClick={() => handleRoleChange('admin')}
            className={`px-3 py-1 rounded-lg ${userRole === 'admin' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'}`}
          >
            ⚙️ Admin
          </button>
        </div>

        {/* Bottom Navigation Tabs */}
        <nav className="flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar border-t border-slate-800">
          {navItems.map(item => {
            if (item.role && item.role !== userRole) return null;

            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-800 text-emerald-400 border border-slate-700 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
