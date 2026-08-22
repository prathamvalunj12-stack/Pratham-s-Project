import React, { useState } from 'react';
import { SpeciesInfo } from '../types/anidex';
import { useAniDex } from '../context/AniDexContext';
import { soundEffects } from '../utils/soundEffects';
import { getCategoryFallbackImage, getVerifiedSpeciesImage } from '../utils/imageUtils';
import { X, Volume2, ShieldAlert, Sparkles, MapPin, Utensils, HeartHandshake, CheckCircle2, AlertTriangle, Radio, Play, Pause, Music, Activity } from 'lucide-react';

export const SpeciesDetailModal: React.FC = () => {
  const { selectedSpecies, setSelectedSpecies } = useAniDex();
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeVariant, setActiveVariant] = useState<'call' | 'song' | 'echolocation'>('call');

  if (!selectedSpecies) return null;

  const getRarityColor = (rarity: SpeciesInfo['rarity']) => {
    switch (rarity) {
      case 'Common': return 'from-slate-500 to-gray-600 border-slate-400 text-slate-100 shadow-slate-500/20';
      case 'Uncommon': return 'from-emerald-600 to-teal-700 border-emerald-400 text-emerald-100 shadow-emerald-500/20';
      case 'Rare': return 'from-blue-600 to-indigo-700 border-blue-400 text-blue-100 shadow-blue-500/20';
      case 'Epic': return 'from-purple-600 to-fuchsia-700 border-purple-400 text-purple-100 shadow-purple-500/20';
      case 'Legendary': return 'from-amber-500 via-orange-600 to-red-600 border-amber-300 text-amber-100 shadow-amber-500/30 animate-pulse';
    }
  };

  const getIucnBadge = (status: SpeciesInfo['iucnStatus']) => {
    switch (status) {
      case 'Least Concern':
        return { bg: 'bg-emerald-900/80 text-emerald-300 border-emerald-700', icon: '🟢', label: 'Least Concern' };
      case 'Near Threatened':
        return { bg: 'bg-yellow-900/80 text-yellow-300 border-yellow-700', icon: '🟡', label: 'Near Threatened' };
      case 'Vulnerable':
        return { bg: 'bg-orange-900/80 text-orange-300 border-orange-700', icon: '🟠', label: 'Vulnerable' };
      case 'Endangered':
        return { bg: 'bg-red-900/80 text-red-300 border-red-700 animate-pulse', icon: '🔴', label: 'Endangered' };
      case 'Critically Endangered':
        return { bg: 'bg-rose-950 text-rose-400 border-rose-600 animate-bounce', icon: '🛑', label: 'Critically Endangered' };
      default:
        return { bg: 'bg-gray-800 text-gray-300 border-gray-700', icon: '⚪', label: status || 'Data Deficient' };
    }
  };

  const iucnInfo = getIucnBadge(selectedSpecies.iucnStatus);

  const handlePlaySound = (variant: 'call' | 'song' | 'echolocation' = 'call') => {
    setActiveVariant(variant);
    setIsPlaying(true);
    const duration = soundEffects.playAnimalSound(
      selectedSpecies.soundType || selectedSpecies.category.toLowerCase(),
      selectedSpecies.commonName,
      variant
    );
    setTimeout(() => {
      setIsPlaying(false);
    }, (duration || 1.5) * 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-950 rounded-3xl border border-emerald-500/40 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top Header Bar */}
        <div className="p-4 bg-emerald-900/60 border-b border-emerald-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl" role="img" aria-label="pokedex">📖</span>
            <span className="font-extrabold text-emerald-200 uppercase tracking-wider text-xs">AniDEX Pokédex Entry</span>
          </div>
          <button
            onClick={() => setSelectedSpecies(null)}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Holographic Card Header & Image */}
          <div className={`relative rounded-2xl p-4 bg-gradient-to-br ${getRarityColor(selectedSpecies.rarity)} border-2 shadow-xl`}>
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Image Frame */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-4 border-white/20 shadow-inner bg-black/40 flex-shrink-0 group">
                <img
                  src={getVerifiedSpeciesImage(selectedSpecies)}
                  alt={selectedSpecies.commonName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = getCategoryFallbackImage(selectedSpecies.category);
                  }}
                />
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-white border border-white/20 uppercase tracking-widest">
                  {selectedSpecies.category}
                </div>
                {/* Audio Button Overlay */}
                <button
                  onClick={handlePlaySound}
                  className="absolute bottom-2 right-2 bg-emerald-500 hover:bg-emerald-400 text-white p-2.5 rounded-full shadow-lg transition-transform active:scale-90 border-2 border-white/40 flex items-center gap-1.5 font-bold text-xs"
                  title="Play Animal Sound Effect"
                >
                  <Volume2 className="w-4 h-4 animate-pulse" />
                  <span>Sound</span>
                </button>
              </div>

              {/* Title & Badges */}
              <div className="flex-1 text-center md:text-left space-y-3">
                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap mb-1">
                    <span className="px-3 py-0.5 rounded-full bg-black/50 text-xs font-extrabold tracking-wider border border-white/20">
                      ★ {selectedSpecies.rarity.toUpperCase()} TIER
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1 ${iucnInfo.bg}`}>
                      <span>{iucnInfo.icon}</span>
                      <span>IUCN: {iucnInfo.label}</span>
                    </span>
                  </div>
                  <h2 className="text-3xl font-black tracking-tight text-white drop-shadow-md">
                    {selectedSpecies.commonName}
                  </h2>
                  <p className="text-sm font-semibold italic text-white/80">
                    {selectedSpecies.scientificName}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-white/90 leading-relaxed bg-black/30 p-3 rounded-xl border border-white/10">
                  {selectedSpecies.description}
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1 text-xs font-bold text-white/90">
                  <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10">
                    <MapPin className="w-3.5 h-3.5 text-amber-300" />
                    <span>Habitat: {selectedSpecies.habitat}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10">
                    <Utensils className="w-3.5 h-3.5 text-emerald-300" />
                    <span className="truncate max-w-[180px]">Diet: {selectedSpecies.diet}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio-Acoustic Sound Library & Vocalization Player */}
          <div className="bg-gradient-to-r from-slate-900 via-emerald-950/90 to-teal-950 p-4 sm:p-5 rounded-2xl border border-emerald-500/50 shadow-lg space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Radio className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                    <span>Bio-Acoustic Sound Library</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-[10px] text-emerald-300 border border-emerald-500/40">
                      SPECIES AUDIO
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300 font-medium">
                    Listen to the natural vocalization & acoustic call of {selectedSpecies.commonName}
                  </p>
                </div>
              </div>

              {/* Live Equalizer Animation */}
              <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-xl border border-white/10">
                <Activity className={`w-4 h-4 ${isPlaying ? 'text-emerald-400 animate-spin' : 'text-slate-500'}`} />
                <div className="flex items-end gap-1 h-5 px-1">
                  <span className={`w-1 rounded-full bg-emerald-400 transition-all ${isPlaying ? 'h-4 animate-bounce' : 'h-1.5'}`}></span>
                  <span className={`w-1 rounded-full bg-teal-400 transition-all ${isPlaying ? 'h-5 animate-bounce [animation-delay:0.15s]' : 'h-2'}`}></span>
                  <span className={`w-1 rounded-full bg-emerald-300 transition-all ${isPlaying ? 'h-3 animate-bounce [animation-delay:0.3s]' : 'h-1'}`}></span>
                  <span className={`w-1 rounded-full bg-amber-400 transition-all ${isPlaying ? 'h-4.5 animate-bounce [animation-delay:0.2s]' : 'h-2.5'}`}></span>
                </div>
              </div>
            </div>

            {/* Main Audio Control Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-black/50 p-3 rounded-xl border border-white/10">
              <button
                onClick={() => handlePlaySound('call')}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 border ${
                  isPlaying 
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-amber-500/20' 
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-emerald-300 shadow-emerald-500/20'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? 'Playing Vocalization...' : 'Play Primary Species Call'}</span>
              </button>

              {/* Call Variants */}
              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                <button
                  onClick={() => handlePlaySound('call')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1.5 whitespace-nowrap ${
                    activeVariant === 'call' 
                      ? 'bg-emerald-600/80 text-white border-emerald-400' 
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Primary Call</span>
                </button>

                <button
                  onClick={() => handlePlaySound('song')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1.5 whitespace-nowrap ${
                    activeVariant === 'song' 
                      ? 'bg-teal-600/80 text-white border-teal-400' 
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
                  }`}
                >
                  <Music className="w-3.5 h-3.5" />
                  <span>Territorial Song</span>
                </button>
              </div>
            </div>
          </div>

          {/* Fun Facts Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Amazing Pokédex Fun Facts</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selectedSpecies.funFacts?.map((fact, idx) => (
                <div key={idx} className="bg-emerald-900/40 p-3.5 rounded-2xl border border-emerald-800/80 text-xs text-emerald-100 font-medium leading-relaxed shadow-sm hover:border-emerald-600 transition-all">
                  <div className="w-6 h-6 rounded-full bg-emerald-800 text-emerald-300 font-bold flex items-center justify-center text-xs mb-2">
                    #{idx + 1}
                  </div>
                  {fact}
                </div>
              ))}
            </div>
          </div>

          {/* Actionable Conservation Tip */}
          <div className="bg-gradient-to-r from-amber-950/80 via-emerald-950 to-teal-950/80 p-4 rounded-2xl border border-amber-500/40 shadow-md">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex-shrink-0">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-amber-300 text-xs sm:text-sm uppercase tracking-wider mb-1">
                  How You Can Protect This Species
                </h4>
                <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
                  {selectedSpecies.conservationTip || 'Protect local green spaces and never leave plastic trash in natural habitats.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-emerald-950 border-t border-emerald-800/80 flex items-center justify-between">
          <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Reward Value: <strong className="text-amber-300">{selectedSpecies.ecoPointsReward} EcoPoints</strong></span>
          </div>
          <button
            onClick={() => setSelectedSpecies(null)}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md"
          >
            Close Entry
          </button>
        </div>
      </div>
    </div>
  );
};
