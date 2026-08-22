import React, { useState } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { SpeciesInfo, SpeciesCategory, RarityTier } from '../types/anidex';
import { soundEffects } from '../utils/soundEffects';
import { getCategoryFallbackImage, getVerifiedSpeciesImage } from '../utils/imageUtils';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Sparkles, 
  Volume2, 
  Lock, 
  Eye, 
  CheckCircle2, 
  ShieldAlert,
  Award
} from 'lucide-react';

export const CollectionPokedexView: React.FC = () => {
  const { starterSpecies, observations, setSelectedSpecies, setIsCameraOpen, unlockAllSpecies } = useAniDex();
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRarity, setSelectedRarity] = useState<string>('All');

  // Map discovered scientific names to count
  const discoveredMap = new Map<string, number>();
  observations.forEach(o => {
    const count = discoveredMap.get(o.scientificName) || 0;
    discoveredMap.set(o.scientificName, count + 1);
  });

  const filteredSpecies = starterSpecies.filter(sp => {
    if (selectedCategory !== 'All' && sp.category !== selectedCategory) return false;
    if (selectedRarity !== 'All' && sp.rarity !== selectedRarity) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchCommon = sp.commonName.toLowerCase().includes(q);
      const matchScientific = sp.scientificName.toLowerCase().includes(q);
      const matchHabitat = sp.habitat.toLowerCase().includes(q);
      if (!matchCommon && !matchScientific && !matchHabitat) return false;
    }
    return true;
  });

  const getRarityGlow = (rarity: RarityTier, isUnlocked: boolean) => {
    if (!isUnlocked) return 'from-slate-800 to-slate-900 border-slate-700/80 text-slate-500';
    switch (rarity) {
      case 'Common': return 'from-slate-800 via-slate-700 to-slate-800 border-slate-500 text-slate-100';
      case 'Uncommon': return 'from-emerald-950 via-teal-900 to-emerald-950 border-emerald-500 text-emerald-100 shadow-emerald-500/10';
      case 'Rare': return 'from-blue-950 via-indigo-900 to-blue-950 border-blue-500 text-blue-100 shadow-blue-500/10';
      case 'Epic': return 'from-purple-950 via-fuchsia-900 to-purple-950 border-purple-500 text-purple-100 shadow-purple-500/10';
      case 'Legendary': return 'from-amber-950 via-orange-900 to-red-950 border-amber-400 text-amber-100 shadow-amber-500/20';
    }
  };

  const unlockedCount = starterSpecies.filter(sp => discoveredMap.has(sp.scientificName)).length;
  const progressPercent = Math.floor((unlockedCount / starterSpecies.length) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Pokédex Header & Progress Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>Wildlife Encyclopedia</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              AniDEX Collection
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Explore your cataloged species. Every photo unlocks a permanent Pokédex entry with audio calls, species details, and conservation guides.
            </p>
          </div>

          {/* Master Progress Box */}
          <div className="bg-slate-800/70 p-4 rounded-xl border border-slate-700/70 w-full md:w-64 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-200">
              <span>Pokédex Progress:</span>
              <span className="text-emerald-400 text-sm font-extrabold">{unlockedCount} / {starterSpecies.length}</span>
            </div>
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-700/60">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 text-center font-medium">
              {progressPercent}% of Encyclopedia Unlocked
            </p>
            {unlockedCount < starterSpecies.length && (
              <button
                onClick={() => unlockAllSpecies()}
                className="w-full mt-1 py-1.5 px-3 bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-black text-xs rounded-lg shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Unlock All Silhouettes</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search species name, habitat, or class..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            />
          </div>

          {/* Category & Rarity Filter Pills */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              <span className="text-[11px] font-semibold text-slate-400 mr-1 flex-shrink-0">Category:</span>
              {['All', 'Mammal', 'Bird', 'Insect', 'Reptile', 'Amphibian', 'Plant', 'Fungus', 'Marine'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              <span className="text-[11px] font-semibold text-slate-400 mr-1 flex-shrink-0">Rarity:</span>
              {['All', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'].map(rarity => (
                <button
                  key={rarity}
                  onClick={() => setSelectedRarity(rarity)}
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold transition-all whitespace-nowrap ${
                    selectedRarity === rarity
                      ? rarity === 'Legendary'
                        ? 'bg-amber-500 text-slate-950 font-extrabold shadow-sm'
                        : rarity === 'Epic'
                        ? 'bg-purple-600 text-white font-bold'
                        : rarity === 'Rare'
                        ? 'bg-blue-600 text-white font-bold'
                        : 'bg-emerald-600 text-white'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {rarity === 'Legendary' ? '✨ Legendary' : rarity}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pokédex Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {filteredSpecies.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-slate-900 rounded-3xl border border-dashed border-slate-800 text-slate-400 text-sm space-y-3">
            <p>No species match your filter criteria.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedRarity('All'); }}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredSpecies.map(sp => {
            const count = discoveredMap.get(sp.scientificName);
            const isUnlocked = count !== undefined && count > 0;

            return (
              <div
                key={sp.id}
                onClick={() => isUnlocked ? setSelectedSpecies(sp) : null}
                className={`group relative rounded-3xl p-4 border-2 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg ${
                  isUnlocked ? `bg-gradient-to-br ${getRarityGlow(sp.rarity, true)} cursor-pointer hover:scale-[1.03] hover:shadow-2xl` : 'bg-slate-900 border-slate-800/80 text-slate-500 opacity-80'
                }`}
              >
                {/* Top Badge Bar */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                    isUnlocked ? 'bg-black/40 text-emerald-300 border-emerald-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {sp.category}
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    {isUnlocked && count > 1 && (
                      <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full shadow-sm">
                        ×{count} Sighted
                      </span>
                    )}
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      isUnlocked ? 'bg-black/50 text-white border border-white/20' : 'bg-slate-800 text-slate-400'
                    }`}>
                      ★ {sp.rarity}
                    </span>
                  </div>
                </div>

                {/* Card Image / Silhouette */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/60 border-2 border-white/10 mb-4 flex items-center justify-center group">
                  {isUnlocked ? (
                    <>
                      <img
                        src={getVerifiedSpeciesImage(sp)}
                        alt={sp.commonName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = getCategoryFallbackImage(sp.category);
                        }}
                      />
                      {/* Audio Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEffects.playAnimalSound(sp.soundType || 'general');
                        }}
                        className="absolute bottom-2 right-2 bg-emerald-500 hover:bg-emerald-400 text-white p-2 rounded-full shadow-lg transition-transform active:scale-90 border border-white/40"
                        title="Listen to species sound"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="relative w-full h-full overflow-hidden bg-slate-950 flex items-center justify-center">
                      {/* Animal Silhouette Image */}
                      <img
                        src={getVerifiedSpeciesImage(sp)}
                        alt="Locked Silhouette"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter brightness-0 contrast-200 opacity-60 group-hover:opacity-85 transition-all duration-500 select-none pointer-events-none"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = getCategoryFallbackImage(sp.category);
                        }}
                      />
                      {/* Dark overlay & badge */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col items-center justify-end p-3 text-center space-y-1">
                        <div className="bg-slate-900/90 p-2 rounded-full border border-slate-700/80 shadow-lg">
                          <Lock className="w-4 h-4 text-amber-400 animate-pulse" />
                        </div>
                        <span className="text-[10px] font-extrabold text-slate-300 uppercase tracking-widest">
                          Locked Silhouette
                        </span>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/90 px-2 py-0.5 rounded-md border border-emerald-800/80">
                          Search in {sp.habitat}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Info */}
                <div className="space-y-1.5 text-center sm:text-left mb-4">
                  <h3 className={`font-black text-base sm:text-lg tracking-tight truncate ${isUnlocked ? 'text-white drop-shadow-sm' : 'text-slate-400'}`}>
                    {isUnlocked ? sp.commonName : '??? Unknown Specimen ???'}
                  </h3>
                  <p className="text-[11px] font-semibold italic text-emerald-300/80 truncate">
                    {isUnlocked ? sp.scientificName : 'Discover to unlock scientific name'}
                  </p>
                  <p className={`text-xs leading-relaxed line-clamp-2 ${isUnlocked ? 'text-slate-300' : 'text-slate-500'}`}>
                    {isUnlocked ? sp.description : `Hint: This ${sp.rarity.toLowerCase()} ${sp.category.toLowerCase()} is often found near ${sp.habitat.toLowerCase()} environments.`}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-1 text-amber-300 text-[11px]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{sp.ecoPointsReward} EcoPoints</span>
                  </div>
                  {isUnlocked ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-[11px] bg-black/40 px-2.5 py-1 rounded-lg border border-white/10 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Eye className="w-3 h-3" /> Inspect Card
                    </span>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsCameraOpen(true);
                      }}
                      className="text-amber-400 hover:text-amber-300 text-[11px] underline font-extrabold"
                    >
                      Scan Now →
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
