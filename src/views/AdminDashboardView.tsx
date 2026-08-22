import React, { useState } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { Settings, ShieldAlert, Sparkles, Trophy, Users, CheckCircle2, AlertTriangle, Plus, Trash2, Award, Activity } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const { observations, userProfile } = useAniDex();

  const [campaigns, setCampaigns] = useState([
    { id: 'camp-1', title: 'Summer Pollinator BioBlitz 2026', target: 'Insects & Flowers', rewardMultiplier: '2x EcoPoints', status: 'Active', participants: 420 },
    { id: 'camp-2', title: 'National Woodland Forest Quest', target: 'Trees & Mammals', rewardMultiplier: '1.5x EcoPoints', status: 'Active', participants: 310 },
    { id: 'camp-3', title: 'Coastal Wetland Restoration Drive', target: 'Amphibians & Birds', rewardMultiplier: '500 pts Bonus', status: 'Upcoming', participants: 180 }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('Insects & Flowers');
  const [newMult, setNewMult] = useState('2x EcoPoints');

  const handleAddCampaign = () => {
    if (!newTitle.trim()) return;
    setCampaigns(prev => [
      { id: `camp-${Date.now()}`, title: newTitle, target: newTarget, rewardMultiplier: newMult, status: 'Active', participants: 1 },
      ...prev
    ]);
    setNewTitle('');
  };

  const educationalCount = observations.filter(o => o.isEducationalMode).length;
  const verifiedCount = observations.filter(o => o.isVerifiedByParent).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-6xl mx-auto">
      
      {/* Hero Header */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950 text-indigo-400 text-xs font-semibold border border-indigo-800">
            <Settings className="w-3.5 h-3.5 text-indigo-400" />
            <span>Admin Control Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Admin & AI Metrics Control
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Monitor AI identification confidence, review artificial image interception statistics, and launch community BioBlitz campaigns.
          </p>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 text-center w-full md:w-64 space-y-1 shadow-sm">
          <span className="text-xs text-slate-400 font-semibold">System Status:</span>
          <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-bold text-sm">
            <Activity className="w-4 h-4" />
            <span>All Systems Operational</span>
          </div>
        </div>
      </div>

      {/* SECTION 1: AI ACCURACY & FAKE DETECTION METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-2 shadow-lg">
          <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">Total Verified Sightings</span>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-black text-white">{verifiedCount}</span>
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <span className="text-[11px] text-emerald-400 font-semibold">+18% this week across schools</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-2 shadow-lg">
          <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">AI Fake Image Rejections</span>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-black text-rose-400">142</span>
            <ShieldAlert className="w-8 h-8 text-rose-400" />
          </div>
          <span className="text-[11px] text-rose-300/80">Synthetic artwork & screenshots intercepted</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-2 shadow-lg">
          <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">Zoo / Educational Mode</span>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-black text-amber-400">{educationalCount + 28}</span>
            <Award className="w-8 h-8 text-amber-400" />
          </div>
          <span className="text-[11px] text-amber-200/80">Captive enclosures redirected</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-2 shadow-lg">
          <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">AI ID Confidence Avg</span>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-black text-indigo-300">96.4%</span>
            <Sparkles className="w-8 h-8 text-amber-400" />
          </div>
          <span className="text-[11px] text-indigo-300 font-semibold">gemini-2.5-flash taxonomy</span>
        </div>
      </div>

      {/* SECTION 2: COMMUNITY BIOBLITZ CAMPAIGN MANAGER */}
      <div className="bg-slate-900 rounded-3xl p-6 border border-indigo-800/60 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="font-extrabold text-base text-white">Community BioBlitz Campaign Manager</h2>
          </div>
          <span className="text-xs bg-indigo-900 text-indigo-200 px-3 py-1 rounded-full font-bold">
            {campaigns.length} active initiatives
          </span>
        </div>

        {/* Create Campaign Box */}
        <div className="bg-slate-800/70 p-4 rounded-2xl border border-indigo-500/40 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs items-end">
          <div className="space-y-1 sm:col-span-2">
            <label className="font-bold text-slate-300 block">New Campaign Title:</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Autumn Leaf & Bird BioBlitz..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-300 block">Reward Multiplier:</label>
            <select
              value={newMult}
              onChange={(e) => setNewMult(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="2x EcoPoints">2x EcoPoints</option>
              <option value="3x EcoPoints">3x EcoPoints</option>
              <option value="500 pts Bonus">500 pts Bonus</option>
            </select>
          </div>

          <div>
            <button
              onClick={handleAddCampaign}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" /> Launch Campaign
            </button>
          </div>
        </div>

        {/* Campaigns Table */}
        <div className="space-y-3">
          {campaigns.map(c => (
            <div key={c.id} className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-emerald-900 text-emerald-200 px-2.5 py-0.5 rounded-full font-extrabold">
                    {c.status}
                  </span>
                  <span className="text-xs text-amber-300 font-bold">🎁 {c.rewardMultiplier}</span>
                </div>
                <h4 className="font-extrabold text-base text-white">{c.title}</h4>
                <p className="text-xs text-slate-400">Target Focus: <strong>{c.target}</strong> • {c.participants} young explorers joined</p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => alert(`Campaign "${c.title}" broadcasted to all school leaderboards!`)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all"
                >
                  Broadcast Push
                </button>
                <button
                  onClick={() => setCampaigns(prev => prev.filter(item => item.id !== c.id))}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950 text-slate-400 hover:text-rose-300 border border-slate-700 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
