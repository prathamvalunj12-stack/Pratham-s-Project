import React, { useState } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { getCategoryFallbackImage, getVerifiedSpeciesImage } from '../utils/imageUtils';
import { TreeCertificate } from '../types/anidex';
import { 
  ShieldCheck, 
  Leaf, 
  Trees, 
  CheckCircle2, 
  AlertCircle, 
  Lock, 
  UserCheck, 
  Award, 
  Sparkles, 
  Download, 
  MapPin, 
  HeartHandshake, 
  Check, 
  X,
  TrendingUp,
  Globe
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const ParentDashboardView: React.FC = () => {
  const { 
    userProfile, 
    updateUserProfile, 
    observations, 
    verifyObservationByParent, 
    approvePublicRecognition, 
    treeCertificates, 
    sponsorTree, 
    approveTreeCertificate 
  } = useAniDex();

  const [selectedNgo, setSelectedNgo] = useState<string>('One Tree Planted & Redwoods Restoration');
  const [treeSpeciesInput, setTreeSpeciesInput] = useState<string>('Coast Redwood (Sequoia sempervirens)');
  const [dedicationMsg, setDedicationMsg] = useState<string>('Planted for our family and a greener planet!');
  const [sponsorSuccessMsg, setSponsorSuccessMsg] = useState<string | null>(null);

  // Filter observations needing parent review
  const pendingVerification = observations.filter(o => !o.isVerifiedByParent || (userProfile.requireParentApprovalForPublic && !o.isPubliclyRecognized));

  const handleSponsor = () => {
    setSponsorSuccessMsg(null);
    const success = sponsorTree(treeSpeciesInput, selectedNgo, dedicationMsg);
    if (success) {
      setSponsorSuccessMsg('🎉 Tree Sponsorship Request submitted! Please approve the digital certificate below to confirm planting with our partner NGO.');
    } else {
      alert('Insufficient EcoPoints! You need 500 EcoPoints to sponsor a real tree plantation.');
    }
  };

  // Activity data for chart
  const chartData = [
    { day: 'Mon', sightings: 2, points: 110 },
    { day: 'Tue', sightings: 3, points: 160 },
    { day: 'Wed', sightings: 1, points: 50 },
    { day: 'Thu', sightings: 4, points: 210 },
    { day: 'Fri', sightings: 2, points: 150 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-6xl mx-auto">
      
      {/* Hero Header */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950 text-amber-400 text-xs font-semibold border border-amber-800">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Parental Verification Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Parent Dashboard & Tree Portal
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Monitor outdoor biodiversity progress, review pending observations before public display, and manage real-world tree plantation sponsorships.
          </p>
        </div>

        {/* Linked Child Summary Card */}
        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 w-full md:w-72 space-y-2 shadow-sm">
          <div className="flex items-center gap-3">
            <img src={userProfile.avatarUrl} alt={userProfile.name} className="w-10 h-10 rounded-full object-cover border border-amber-400 flex-shrink-0" />
            <div className="min-w-0">
              <h4 className="font-bold text-sm text-white truncate">{userProfile.name}</h4>
              <p className="text-xs text-amber-400 font-medium">Level {userProfile.level} Explorer</p>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-xs font-bold">
            <span className="text-slate-400">EcoPoints Balance:</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" /> {userProfile.ecoPoints} pts
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 1: SAFETY CONTROLS & ACTIVITY OVERVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Safety & Privacy Toggle Card */}
        <div className="bg-slate-900 rounded-3xl p-6 border border-emerald-800/60 shadow-lg space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Lock className="w-5 h-5 text-amber-400" />
            <h2 className="font-extrabold text-base text-white">Safety & Privacy Settings</h2>
          </div>

          <div className="space-y-4 text-xs">
            <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700 space-y-2">
              <span className="font-bold text-slate-300 block">Linked Parent Email Account:</span>
              <div className="flex items-center justify-between font-mono text-emerald-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <span>{userProfile.parentEmail || 'parent@example.com'}</span>
                <span className="text-[10px] bg-emerald-900 text-emerald-200 px-2 py-0.5 rounded font-sans font-bold">Verified</span>
              </div>
            </div>

            <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="font-extrabold text-white block">Require Approval for Leaderboards</span>
                <p className="text-[11px] text-slate-400">Photos must be parent-verified before public recognition.</p>
              </div>
              <input
                type="checkbox"
                checked={userProfile.requireParentApprovalForPublic}
                onChange={(e) => updateUserProfile(prev => ({ ...prev, requireParentApprovalForPublic: e.target.checked }))}
                className="w-5 h-5 rounded border-slate-600 text-emerald-600 focus:ring-emerald-500 bg-slate-900 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Weekly Engagement Chart */}
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-6 border border-emerald-800/60 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h2 className="font-extrabold text-base text-white">Child Outdoor Engagement Activity</h2>
            </div>
            <span className="text-xs text-slate-400">Last 5 Days Sightings vs EcoPoints</span>
          </div>

          <div className="h-48 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }} 
                />
                <Bar dataKey="points" name="EcoPoints Earned" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#10b981' : '#14b8a6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SECTION 2: PENDING RECOGNITION / VERIFICATION QUEUE */}
      <div className="bg-slate-900 rounded-3xl p-6 border border-emerald-800/60 shadow-lg space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-400" />
            <h2 className="font-extrabold text-base text-white">Parent Approval Queue</h2>
          </div>
          <span className="text-xs bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full font-bold border border-amber-500/30">
            {pendingVerification.length} pending review
          </span>
        </div>

        {pendingVerification.length === 0 ? (
          <div className="py-12 text-center bg-slate-800/40 rounded-2xl border border-dashed border-slate-700 text-slate-400 text-xs">
            🎉 All child observations are verified and approved for public leaderboard display!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingVerification.map(obs => (
              <div key={obs.id} className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img 
                    src={getVerifiedSpeciesImage(obs)} 
                    alt={obs.commonName} 
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover border border-white/10 flex-shrink-0" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = getCategoryFallbackImage(obs.category);
                    }}
                  />
                  <div className="min-w-0 space-y-1">
                    <h4 className="font-extrabold text-sm text-white truncate">{obs.commonName}</h4>
                    <p className="text-[11px] text-slate-400 truncate">{obs.location.placeName} ({obs.location.habitat})</p>
                    <span className="inline-block text-[10px] font-bold text-amber-300 bg-amber-950 px-2 py-0.5 rounded">
                      {!obs.isVerifiedByParent ? '⚠️ Needs ID Verify' : '🔒 Awaiting Leaderboard Approval'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 flex-shrink-0">
                  {!obs.isVerifiedByParent && (
                    <button
                      onClick={() => verifyObservationByParent(obs.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" /> Verify Sighting
                    </button>
                  )}
                  {!obs.isPubliclyRecognized && (
                    <button
                      onClick={() => approvePublicRecognition(obs.id)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                    >
                      <Globe className="w-3.5 h-3.5" /> Approve Public
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 3: TREE PLANTATION SPONSORSHIP PORTAL */}
      <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 rounded-3xl p-6 sm:p-8 border-2 border-amber-500/60 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-emerald-800/80 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl" role="img" aria-label="tree">🌱</span>
              <h2 className="text-xl font-black text-white">Real-World Tree Plantation Portal</h2>
            </div>
            <p className="text-xs sm:text-sm text-emerald-200/90 font-medium">
              Redeem your child's earned EcoPoints to sponsor real native tree plantings through official NGO partners! Each tree costs <strong className="text-amber-300">500 EcoPoints</strong> and issues a verified digital certificate.
            </p>
          </div>
          <div className="bg-amber-500/20 border border-amber-500/40 px-4 py-2 rounded-2xl text-amber-300 font-black text-sm flex items-center gap-2 flex-shrink-0">
            <Leaf className="w-4 h-4" />
            <span>Balance: {userProfile.ecoPoints} pts</span>
          </div>
        </div>

        {sponsorSuccessMsg && (
          <div className="bg-emerald-900/90 border border-emerald-500 p-4 rounded-2xl text-xs text-emerald-100 font-bold flex items-center justify-between animate-in fade-in duration-200">
            <span>{sponsorSuccessMsg}</span>
            <button onClick={() => setSponsorSuccessMsg(null)} className="text-emerald-300 hover:text-white font-black ml-4"><X className="w-4 h-4" /></button>
          </div>
        )}

        {/* Sponsor Form Box */}
        <div className="bg-slate-900/80 p-6 rounded-2xl border border-emerald-800/80 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-extrabold text-slate-300 block">Select Partner NGO:</label>
            <select
              value={selectedNgo}
              onChange={(e) => setSelectedNgo(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="One Tree Planted & Redwoods Restoration">One Tree Planted & Redwoods Restoration</option>
              <option value="WWF Global Reforestation Initiative">WWF Global Reforestation Initiative</option>
              <option value="Green Earth Youth Conservancy">Green Earth Youth Conservancy</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-extrabold text-slate-300 block">Target Native Species:</label>
            <input
              type="text"
              value={treeSpeciesInput}
              onChange={(e) => setTreeSpeciesInput(e.target.value)}
              placeholder="e.g. Coast Redwood, Native Oak..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-extrabold text-slate-300 block">Dedication Message:</label>
            <input
              type="text"
              value={dedicationMsg}
              onChange={(e) => setDedicationMsg(e.target.value)}
              placeholder="In honor of our backyard birds..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="col-span-full pt-2 flex justify-end">
            <button
              onClick={handleSponsor}
              disabled={userProfile.ecoPoints < 500}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-red-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/30 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trees className="w-5 h-5" />
              <span>Sponsor 1 Real Tree (500 EcoPoints)</span>
            </button>
          </div>
        </div>

        {/* Digital Certificates Gallery */}
        <div className="space-y-4 pt-4">
          <h3 className="font-black text-base text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>Digital Tree Certificates Gallery ({treeCertificates.length})</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {treeCertificates.map(cert => (
              <div
                key={cert.id}
                className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-5 rounded-2xl border-2 border-amber-500/60 shadow-xl relative overflow-hidden flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                    <span className="font-mono text-xs font-black text-amber-400 bg-amber-950/80 px-2.5 py-0.5 rounded border border-amber-500/40">
                      {cert.serialNumber}
                    </span>
                    <span className="text-[10px] bg-emerald-900 text-emerald-200 px-2 py-0.5 rounded font-bold">
                      {cert.partnerNgo}
                    </span>
                  </div>

                  <h4 className="font-black text-base text-white">{cert.treeSpeciesName}</h4>
                  <p className="text-xs text-slate-300 italic">"{cert.dedicationMessage}"</p>
                  
                  <div className="text-[11px] text-slate-400 flex items-center gap-3 pt-1">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-400" /> {cert.locationCountry}</span>
                    <span>• Sponsored: {cert.sponsoredDate}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                  {cert.parentApproved ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-[11px] bg-emerald-950 px-2.5 py-1 rounded border border-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Planted & Confirmed
                    </span>
                  ) : (
                    <button
                      onClick={() => approveTreeCertificate(cert.id)}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1.5 rounded-xl font-black text-xs shadow-md flex items-center gap-1 animate-pulse"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve Tree Certificate
                    </button>
                  )}

                  <button
                    onClick={() => alert(`Certificate ${cert.serialNumber} ready for printing or download!`)}
                    className="text-slate-300 hover:text-white flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px]"
                  >
                    <Download className="w-3 h-3" /> Certificate
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
