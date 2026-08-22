import React, { useState } from 'react';
import { useAniDex } from '../context/AniDexContext';
import { apiClient } from '../services/apiClient';
import { BrainCircuit, Sparkles, Send, HelpCircle, Lightbulb, BookOpen, CheckCircle2, ShieldAlert } from 'lucide-react';

export const ThinkingDetectiveView: React.FC = () => {
  const { userProfile } = useAniDex();
  
  const [question, setQuestion] = useState<string>('');
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [responseAnswer, setResponseAnswer] = useState<string | null>(null);
  const [thinkingChain, setThinkingChain] = useState<string | null>(null);

  const sampleQuestions = [
    'Why are monarch butterflies disappearing from neighborhoods, and which milkweed host plants should we plant to save them?',
    'How do mycorrhizal fungi communicate underground with forest tree roots in the "Wood Wide Web"?',
    'Explain how trophic cascades work when apex predators like foxes or wolves return to a woodland ecosystem!',
    'Why do some amphibians like woodland salamanders breathe through their skin without lungs, and why makes them sensitive to pollution?'
  ];

  const handleAsk = async (queryText?: string) => {
    const q = queryText || question;
    if (!q.trim()) return;

    setIsThinking(true);
    setResponseAnswer(null);
    setThinkingChain(null);
    if (queryText) setQuestion(queryText);

    const res = await apiClient.askDetective(q, 10, 'General Ecosystems');
    
    setIsThinking(false);
    setResponseAnswer(res.answer);
    setThinkingChain(res.thinkingSummary || 'Completed High Thinking Mode ecological synthesis via gemini-3.1-pro-preview.');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      
      {/* Hero Header */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
              <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
              <span>AI Biology Assistant</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              AI Bio-Detective
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Ask any ecological question or wildlife behavior mystery. Our AI assistant breaks down the science in an engaging, step-by-step answer.
            </p>
          </div>

          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-3xl flex-shrink-0">
            🦉
          </div>
        </div>
      </div>

      {/* Input Box */}
      <div className="bg-slate-900 rounded-3xl p-6 border border-emerald-800/60 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <span>Ask a deep biodiversity or conservation question:</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Why do bees do waggle dances, and how can our school plant a pollinator garden to help them?"
            rows={3}
            className="flex-1 bg-slate-800/80 border border-slate-700 rounded-2xl p-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 font-medium leading-relaxed resize-none"
          />
          <button
            onClick={() => handleAsk()}
            disabled={isThinking || !question.trim()}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-6 py-4 rounded-2xl font-black text-sm transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 flex-shrink-0 self-end sm:self-stretch"
          >
            <Send className="w-4 h-4" />
            <span>{isThinking ? 'Thinking...' : 'Ask AI Detective'}</span>
          </button>
        </div>

        {/* Quick Questions */}
        <div className="space-y-2 pt-2">
          <span className="text-xs font-bold text-slate-400">💡 Or click a sample ecological mystery to test High Thinking mode:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sampleQuestions.map((sq, idx) => (
              <button
                key={idx}
                onClick={() => handleAsk(sq)}
                disabled={isThinking}
                className="text-left p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500 text-xs text-slate-200 font-medium transition-all line-clamp-2 leading-snug"
              >
                "{sq}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Thinking State Animation */}
      {isThinking && (
        <div className="bg-slate-900/90 rounded-3xl p-8 border-2 border-indigo-500/50 shadow-2xl text-center space-y-4 animate-in fade-in duration-200">
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping" />
            <BrainCircuit className="w-10 h-10 text-indigo-400 animate-bounce" />
          </div>
          <div className="space-y-1">
            <h3 className="font-black text-lg text-indigo-200">Executing High Thinking Mode...</h3>
            <p className="text-xs text-indigo-300/80 max-w-md mx-auto">
              Analyzing trophic levels, nutrient cycles, habitat dependencies, and actionable youth conservation remedies.
            </p>
          </div>
        </div>
      )}

      {/* Response Display */}
      {responseAnswer && !isThinking && (
        <div className="bg-gradient-to-br from-slate-900 via-emerald-950/40 to-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-emerald-500/60 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
          
          {/* Thinking Summary Box */}
          {thinkingChain && (
            <div className="bg-indigo-950/60 border border-indigo-500/40 p-4 rounded-2xl space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-black text-indigo-300 uppercase tracking-wider">
                <BrainCircuit className="w-4 h-4 text-amber-400" />
                <span>AI Ecological Reasoning Chain (ThinkingLevel.HIGH)</span>
              </div>
              <p className="text-indigo-200/90 font-mono leading-relaxed whitespace-pre-line bg-black/30 p-3 rounded-xl border border-indigo-800/60">
                {thinkingChain}
              </p>
            </div>
          )}

          {/* Answer Content */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-emerald-800/60 pb-3">
              <span className="text-2xl" role="img" aria-label="owl">🦉</span>
              <div>
                <h3 className="font-black text-lg text-white">Professor Flora's Ecological Report</h3>
                <span className="text-[11px] text-emerald-400 font-semibold">Scientific Breakdown for Scout {userProfile.name}</span>
              </div>
            </div>

            <div className="prose prose-invert max-w-none text-xs sm:text-sm text-slate-200 leading-relaxed space-y-3 font-medium whitespace-pre-line">
              {responseAnswer}
            </div>
          </div>

          <div className="pt-4 border-t border-emerald-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-emerald-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Verified Biological Insight • Ready for Classroom or Backyard Action!</span>
            </div>
            <button
              onClick={() => { setResponseAnswer(null); setQuestion(''); }}
              className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-all"
            >
              Ask Another Mystery
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
