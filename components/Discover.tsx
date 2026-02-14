
import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Music2, Headphones } from 'lucide-react';
import { Track } from '../types';
import { geminiService } from '../services/geminiService';

interface DiscoverProps {
  tracks: Track[];
  onPlay: (track: Track) => void;
  currentTrackId?: string;
}

const Discover: React.FC<DiscoverProps> = ({ tracks, onPlay, currentTrackId }) => {
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecs = async () => {
      const history = tracks.slice(0, 3).map(t => t.title);
      const recs = await geminiService.getRecommendations(history);
      setAiSuggestions(recs);
      setLoading(false);
    };
    fetchRecs();
  }, []);

  return (
    <div className="space-y-12">
      {/* AI Hero */}
      <section className="relative h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-800 flex flex-col justify-center px-12">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-white/10 to-transparent blur-3xl animate-pulse" />
        </div>
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-2 text-white/60 mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-widest">AI Discovery</span>
          </div>
          <h1 className="text-5xl font-black mb-6 leading-tight">Your Weekly<br />Curated Mix</h1>
          <button className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-all transform hover:scale-105 active:scale-95 shadow-2xl">LISTEN NOW</button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-zinc-400" />
              <h2 className="text-xl font-bold">Trending Charts</h2>
            </div>
            <div className="space-y-4">
              {tracks.map((track, idx) => (
                <div 
                  key={track.id} 
                  onClick={() => onPlay(track)}
                  className="group flex items-center gap-4 p-4 hover:bg-zinc-900 rounded-2xl border border-transparent hover:border-zinc-800 transition-all cursor-pointer"
                >
                  <span className="w-6 text-zinc-600 font-bold">{idx + 1}</span>
                  <img src={track.coverUrl} className="w-12 h-12 rounded-lg object-cover shadow-lg" alt="" />
                  <div className="flex-1">
                    <p className={`font-bold ${currentTrackId === track.id ? 'text-green-500' : 'text-white'}`}>{track.title}</p>
                    <p className="text-xs text-zinc-500">{track.artist}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end mr-4">
                      <span className="text-[10px] text-zinc-600 uppercase font-bold">Listens</span>
                      <span className="text-xs font-medium text-zinc-400">{(track.likes * 42).toLocaleString()}</span>
                    </div>
                    <Headphones className="w-4 h-4 text-zinc-700 group-hover:text-white transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Music2 className="w-5 h-5 text-zinc-500" />
              AI Suggestions
            </h3>
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-10 bg-zinc-900 rounded-xl animate-pulse" />)}
              </div>
            ) : (
              <div className="space-y-3">
                {aiSuggestions.map((tag, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-zinc-700 cursor-pointer group transition-all">
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors capitalize">{tag}</span>
                    <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <TrendingUp className="w-3 h-3 text-white" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-8 pt-6 border-t border-zinc-800">
              <p className="text-xs text-zinc-500 leading-relaxed">
                Our Gemini-powered engine analyzes your listening habits to predict what matches your mood today.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Discover;
