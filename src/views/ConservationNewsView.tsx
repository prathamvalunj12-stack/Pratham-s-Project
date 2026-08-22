import React, { useState, useEffect } from 'react';
import { apiClient } from '../services/apiClient';
import { NewsItem } from '../types/anidex';
import { Newspaper, Search, Sparkles, ExternalLink, Globe, Calendar, Tag, Trees } from 'lucide-react';

export const ConservationNewsView: React.FC = () => {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [topic, setTopic] = useState<string>('monarch butterfly recovery and youth tree planting');
  const [groundingMetadata, setGroundingMetadata] = useState<any>(null);

  useEffect(() => {
    handleFetchNews();
  }, []);

  const handleFetchNews = async () => {
    setIsLoading(true);
    const result = await apiClient.fetchConservationNews(topic);
    setNewsList(result.news || []);
    setGroundingMetadata(result.groundingMetadata);
    setIsLoading(false);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Endangered Recovery': return 'bg-emerald-900/80 text-emerald-300 border-emerald-700';
      case 'BioBlitz Event': return 'bg-purple-900/80 text-purple-300 border-purple-700';
      case 'Tree Planting': return 'bg-amber-900/80 text-amber-300 border-amber-700';
      default: return 'bg-blue-900/80 text-blue-300 border-blue-700';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto">
      
      {/* Hero Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-md space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
              <Newspaper className="w-3.5 h-3.5 text-emerald-400" />
              <span>Eco News & BioBlitz Feed</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Conservation & Wildlife News
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Stay inspired with real-time updates on endangered species recovery, citizen science BioBlitz events, and global tree planting milestones.
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Search wildlife news topic..."
              className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full sm:w-64 font-medium"
            />
            <button
              onClick={handleFetchNews}
              disabled={isLoading}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 disabled:opacity-50 shadow-sm"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{isLoading ? 'Searching...' : 'Search News'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full py-16 text-center text-emerald-400 font-bold text-sm bg-slate-900 rounded-3xl border border-slate-800">
            <Sparkles className="w-8 h-8 animate-spin mx-auto mb-3 text-amber-400" />
            <span>Searching Google Search Grounded environmental news feeds...</span>
          </div>
        ) : newsList.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 text-xs">
            No conservation articles found. Try another search keyword!
          </div>
        ) : (
          newsList.map(item => (
            <div
              key={item.id}
              className="bg-slate-900 rounded-3xl p-6 border border-slate-800 hover:border-emerald-500/60 transition-all flex flex-col justify-between shadow-lg group"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-emerald-400" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-white group-hover:text-emerald-300 transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-300/90 leading-relaxed bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400 flex items-center gap-1.5 truncate max-w-[160px]">
                  <Globe className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span className="truncate">{item.source}</span>
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 hover:text-amber-200 flex items-center gap-1 text-[11px] font-black underline flex-shrink-0"
                >
                  <span>Read Story</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Grounding Notice */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center text-xs text-slate-400">
        🌐 All news items are indexed to promote positive environmental stewardship, tree planting awareness, and youth BioBlitz participation.
      </div>
    </div>
  );
};
