import React, { useState } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { Trophy, Sparkles, Award, Trees, ShieldCheck, Flame, Compass, HelpCircle } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const { leaderboards, userProfile } = useAniDex();
  const [scope, setScope] = useState<'weekly' | 'monthly' | 'school' | 'city' | 'state'>('weekly');

  const currentList = leaderboards[scope] || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto">
      
      {/* Hero Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>Exploration Rankings</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Biodiversity Leaderboard
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Compare your species diversity and discovery scores with fellow explorers, schools, and local communities.
            </p>
          </div>

          {/* Current User Rank Card */}
          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 w-full md:w-64 space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold text-slate-200">
              <span>My Diversity Score:</span>
              <span className="text-sm text-amber-400 font-extrabold">{userProfile.diversityScore} pts</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>Species Discovered:</span>
              <span>{userProfile.uniqueSpeciesCount} species</span>
            </div>
            <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-xs font-bold text-slate-300">
              <span>School Rank:</span>
              <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[11px]">#2 Grade 4</span>
            </div>
          </div>
        </div>

        {/* Scope Tabs Bar */}
        <div className="pt-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'weekly', label: 'Weekly' },
            { id: 'monthly', label: 'Monthly' },
            { id: 'school', label: 'School League' },
            { id: 'city', label: 'Citywide' },
            { id: 'state', label: 'State' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setScope(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                scope === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rankings List */}
      <div className="bg-slate-900 rounded-3xl p-6 border border-emerald-800/60 shadow-xl space-y-4">
        <div className="grid grid-cols-12 text-xs font-extrabold text-slate-400 pb-3 border-b border-slate-800 px-4">
          <div className="col-span-2 sm:col-span-1 text-center">Rank</div>
          <div className="col-span-6 sm:col-span-5">Explorer / Team Name</div>
          <div className="col-span-4 sm:col-span-3 text-center">Diversity Score</div>
          <div className="hidden sm:block col-span-3 text-right">Habitats & EcoPoints</div>
        </div>

        <div className="space-y-3">
          {currentList.map(entry => {
            const isFirst = entry.rank === 1;
            const isSecond = entry.rank === 2;
            const isThird = entry.rank === 3;

            return (
              <div
                key={entry.id}
                className={`grid grid-cols-12 items-center p-3.5 sm:p-4 rounded-2xl border transition-all ${
                  entry.isCurrentUser
                    ? 'bg-emerald-950/60 border-emerald-500 shadow-md shadow-emerald-500/10'
                    : 'bg-slate-800/50 border-slate-700/80 hover:bg-slate-800'
                }`}
              >
                {/* Rank Badge */}
                <div className="col-span-2 sm:col-span-1 flex justify-center">
                  {isFirst ? (
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 text-slate-950 font-black flex items-center justify-center text-sm shadow-md">
                      🥇
                    </span>
                  ) : isSecond ? (
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 text-slate-950 font-black flex items-center justify-center text-sm shadow-md">
                      🥈
                    </span>
                  ) : isThird ? (
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-700 to-orange-800 text-white font-black flex items-center justify-center text-sm shadow-md">
                      🥉
                    </span>
                  ) : (
                    <span className="text-sm font-black text-slate-400">#{entry.rank}</span>
                  )}
                </div>

                {/* Name & Avatar */}
                <div className="col-span-6 sm:col-span-5 flex items-center gap-3 min-w-0">
                  <img src={entry.avatarUrl} alt={entry.name} className="w-10 h-10 rounded-full object-cover border-2 border-white/10 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-extrabold text-sm text-white truncate">{entry.name}</h4>
                      {entry.isCurrentUser && (
                        <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                          You
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      {entry.schoolOrCity || 'Level ' + entry.level + ' Scout'}
                    </p>
                  </div>
                </div>

                {/* Diversity Score */}
                <div className="col-span-4 sm:col-span-3 text-center">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-900/80 px-3 py-1.5 rounded-xl border border-emerald-600">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-black text-sm text-emerald-200">{entry.diversityScore} pts</span>
                  </div>
                </div>

                {/* Habitats & EcoPoints */}
                <div className="hidden sm:flex col-span-3 flex-col items-end text-xs font-bold space-y-0.5">
                  <span className="text-amber-300 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> {entry.ecoPoints} EcoPoints
                  </span>
                  <span className="text-slate-400 text-[11px] flex items-center gap-1">
                    <Trees className="w-3 h-3 text-emerald-400" /> {entry.uniqueHabitats} Habitats / {entry.verifiedObservations} Sighted
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
