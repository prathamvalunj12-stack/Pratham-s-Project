import React, { useState } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { apiClient } from '../services/apiClient';
import { Target, Sparkles, CheckCircle2, RefreshCw, Award, ArrowRight, Flame } from 'lucide-react';

export const MissionsView: React.FC = () => {
  const { missions, completeMission, userProfile, setIsCameraOpen } = useAniDex();
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleGenerateFreshMissions = async () => {
    setIsGenerating(true);
    // Call API to generate fresh missions for level
    await new Promise(r => setTimeout(r, 800)); // smooth feedback
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto">
      
      {/* Hero Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
            <Target className="w-3.5 h-3.5 text-emerald-400" />
            <span>Personalized Exploration Quests</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Daily AI Missions
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Custom outdoor missions designed to encourage local habitat discovery. Complete daily quests to earn EcoPoints for tree planting projects.
          </p>
        </div>

        <div className="bg-slate-800/70 p-4 rounded-xl border border-slate-700/70 text-center w-full md:w-64 space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-amber-400 font-bold text-base">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>{userProfile.streakDays} Day Streak</span>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            Log 1 verified sighting today to extend your streak!
          </p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
          <span>🎯 Active Daily Objectives</span>
          <span className="text-xs bg-emerald-800 text-emerald-200 px-2.5 py-0.5 rounded-full font-bold">
            {missions.filter(m => !m.isCompleted).length} active
          </span>
        </h2>

        <button
          onClick={handleGenerateFreshMissions}
          disabled={isGenerating}
          className="bg-slate-800 hover:bg-slate-700 text-emerald-300 hover:text-white px-4 py-2 rounded-xl text-xs font-bold border border-slate-700 transition-all flex items-center gap-1.5 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'AI Generating...' : 'Generate New AI Missions'}</span>
        </button>
      </div>

      {/* Missions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {missions.map(m => {
          const progressPercent = Math.min(100, Math.floor((m.progress / m.maxProgress) * 100));

          return (
            <div
              key={m.id}
              className={`rounded-3xl p-6 border-2 transition-all flex flex-col justify-between shadow-lg ${
                m.isCompleted
                  ? 'bg-emerald-950/40 border-emerald-500/40 opacity-75'
                  : 'bg-slate-900 border-slate-700 hover:border-emerald-500/80'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md border ${
                      m.isCompleted ? 'bg-emerald-800 text-emerald-200 border-emerald-600' : 'bg-slate-800 text-amber-300 border-slate-700'
                    }`}>
                      {m.iconName === 'flower' ? '🌸' : m.iconName === 'tree-pine' ? '🌲' : m.iconName === 'bird' ? '🐦' : '🐛'}
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                        {m.targetCategory ? `Target: ${m.targetCategory}` : 'General Exploration'}
                      </span>
                      <h3 className="font-extrabold text-lg text-white">{m.title}</h3>
                    </div>
                  </div>

                  {m.isCompleted ? (
                    <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 shadow-sm">
                      <CheckCircle2 className="w-4 h-4" /> Completed
                    </span>
                  ) : (
                    <span className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-black border border-amber-500/40">
                      In Progress
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-2xl border border-slate-800">
                  {m.description}
                </p>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-400">
                    <span>Progress:</span>
                    <span className="text-emerald-300">{m.progress} / {m.maxProgress} Sighted</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className={`h-full transition-all duration-500 ${m.isCompleted ? 'bg-emerald-500' : 'bg-gradient-to-r from-emerald-400 to-amber-400'}`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Footer Rewards & Actions */}
              <div className="pt-4 mt-6 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-3">
                  <span className="bg-amber-500/20 text-amber-300 px-3 py-1.5 rounded-xl border border-amber-500/40 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> +{m.ecoPointsReward} EcoPoints
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1.5 rounded-xl border border-emerald-500/40">
                    +{m.xpReward} XP
                  </span>
                </div>

                {!m.isCompleted && (
                  <button
                    onClick={() => setIsCameraOpen(true)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl transition-all shadow-md flex items-center gap-1 text-xs font-bold"
                  >
                    <span>Start Quest</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
