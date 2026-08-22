import React, { useState, useEffect } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { apiClient } from '../services/apiClient';
import { getCategoryFallbackImage, getVerifiedSpeciesImage } from '../utils/imageUtils';
import { HotspotLocation, HabitatType } from '../types/anidex';
import { 
  Compass, 
  MapPin, 
  Search, 
  Sparkles, 
  Filter, 
  ExternalLink, 
  Trees, 
  Navigation, 
  ShieldCheck, 
  AlertCircle,
  Eye
} from 'lucide-react';

export const ExploreMapView: React.FC = () => {
  const { observations, setSelectedSpecies, starterSpecies, setIsCameraOpen } = useAniDex();
  
  const [selectedHabitatFilter, setSelectedHabitatFilter] = useState<string>('All');
  const [hotspots, setHotspots] = useState<HotspotLocation[]>([]);
  const [isLoadingHotspots, setIsLoadingHotspots] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('nature parks, botanical gardens, and wildlife reserves');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number }>({ lat: 37.7749, lng: -122.4194 });
  const [groundingCitations, setGroundingCitations] = useState<any>(null);

  // Load initial hotspots
  useEffect(() => {
    handleSearchHotspots();
  }, []);

  const handleSearchHotspots = async () => {
    setIsLoadingHotspots(true);
    const result = await apiClient.exploreHotspots(userCoords.lat, userCoords.lng, searchQuery);
    setHotspots(result.hotspots || []);
    setGroundingCitations(result.groundingMetadata);
    setIsLoadingHotspots(false);
  };

  const filteredObservations = observations.filter(o => {
    if (selectedHabitatFilter === 'All') return true;
    return o.location.habitat === selectedHabitatFilter;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner & Map Controls */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              <span>Real-World Biodiversity Map</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Explore Nature & Sightings
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Every photo you take is geo-tagged to your exploration map. Discover local habitats, verified species observations, and nearby nature trails.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setIsCameraOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow transition-all flex items-center justify-center gap-2"
            >
              <span>📸</span>
              <span>Log New Discovery</span>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: AI BIODIVERSITY HOTSPOT FINDER */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Local Nature Guide</span>
              </span>
              <h2 className="text-base font-extrabold text-white">Nearby Exploration Hotspots</h2>
            </div>
            <p className="text-xs text-slate-400">
              Discover real local botanical gardens, nature preserves, and bird sanctuaries near you.
            </p>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. woodland trails, bird parks..."
              className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full sm:w-64 font-medium"
            />
            <button
              onClick={handleSearchHotspots}
              disabled={isLoadingHotspots}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 disabled:opacity-50"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{isLoadingHotspots ? 'Searching...' : 'Find Hotspots'}</span>
            </button>
          </div>
        </div>

        {/* Hotspots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoadingHotspots ? (
            <div className="col-span-full py-12 text-center text-emerald-400 font-semibold text-sm">
              <Sparkles className="w-5 h-5 animate-spin mx-auto mb-2 text-amber-400" />
              <span>Finding local nature preserves and biodiversity trails...</span>
            </div>
          ) : hotspots.length === 0 ? (
            <div className="col-span-full py-8 text-center text-slate-400 text-xs">
              No specific hotspots found for this search. Try searching for "nature reserve" or "botanical garden".
            </div>
          ) : (
            hotspots.map((spot, idx) => (
              <div
                key={idx}
                className="bg-slate-800/60 hover:bg-slate-800 p-4 rounded-xl border border-slate-700/70 transition-all flex flex-col justify-between shadow-sm group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <span>★ {spot.rating || 4.8}</span>
                    </div>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 font-semibold px-2 py-0.5 rounded-md border border-emerald-800">
                      Nature Spot
                    </span>
                  </div>
                  
                  <h3 className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors">
                    {spot.name}
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span className="truncate">{spot.address || 'Local Nature Park & Trail'}</span>
                  </p>
                  
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    {spot.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-700/60 flex items-center justify-between text-xs font-semibold">
                  <div className="flex items-center gap-1 text-emerald-400">
                    <Trees className="w-3.5 h-3.5" />
                    <span>Target: {spot.targetHabitats?.join(', ') || 'Forest, Wetland'}</span>
                  </div>
                  <button
                    onClick={() => setIsCameraOpen(true)}
                    className="text-amber-400 hover:text-amber-300 flex items-center gap-1 text-[11px]"
                  >
                    <span>Explore Here</span>
                    <Navigation className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* SECTION 2: VERIFIED USER DISCOVERIES MAP VIEW */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              <span>📍 My Verified Discoveries Map</span>
              <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-md font-semibold">
                {filteredObservations.length} sightings
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Only verified live captures are plotted here.
            </p>
          </div>

          {/* Habitat Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-slate-400 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Filter:
            </span>
            {['All', 'Forest', 'Urban', 'Grassland', 'Wetland', 'Coastal'].map(hab => (
              <button
                key={hab}
                onClick={() => setSelectedHabitatFilter(hab)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  selectedHabitatFilter === hab
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {hab}
              </button>
            ))}
          </div>
        </div>

        {/* Spatial Map Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredObservations.length === 0 ? (
            <div className="col-span-full py-12 text-center bg-slate-800/40 rounded-xl border border-dashed border-slate-700 text-slate-400 text-xs">
              No observations logged in this habitat yet. Open the camera scanner to take your first wildlife photo!
            </div>
          ) : (
            filteredObservations.map(obs => (
              <div
                key={obs.id}
                className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/70 hover:border-emerald-500/60 transition-all flex flex-col justify-between shadow-sm"
              >
                <div className="flex items-start gap-3 mb-3">
                  <img 
                    src={getVerifiedSpeciesImage(obs)} 
                    alt={obs.commonName} 
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-lg object-cover border border-slate-700 flex-shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = getCategoryFallbackImage(obs.category);
                    }}
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                        {obs.category}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400">★ {obs.rarity}</span>
                      {obs.isEducationalMode && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800">
                          Captive / Zoo
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-sm text-white truncate">{obs.commonName}</h4>
                    <p className="text-xs text-slate-400 truncate flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                      <span>{obs.location.placeName || `${obs.location.habitat} Zone`}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-1 text-xs bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 text-slate-300">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Coordinates:</span>
                    <span className="font-mono text-emerald-400 font-semibold">
                      {obs.location.lat.toFixed(4)}°, {obs.location.lng.toFixed(4)}°
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Date:</span>
                    <span>{new Date(obs.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-700/60 flex items-center justify-between text-xs font-semibold">
                  {obs.isVerifiedByParent ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  ) : (
                    <span className="text-amber-400 flex items-center gap-1 text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5" /> Pending Review
                    </span>
                  )}
                  <button
                    onClick={() => {
                      const match = starterSpecies.find(s => s.commonName === obs.commonName);
                      if (match) setSelectedSpecies(match);
                    }}
                    className="text-slate-300 hover:text-white flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px]"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View Card</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
