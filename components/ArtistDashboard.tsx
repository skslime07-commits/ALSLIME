
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Track, AnalyticsData } from '../types';
import { Users, TrendingUp, Music, Play, Heart, Award } from 'lucide-react';

const MOCK_ANALYTICS: AnalyticsData[] = [
  { name: 'Mon', listens: 400, likes: 240 },
  { name: 'Tue', listens: 300, likes: 139 },
  { name: 'Wed', listens: 200, likes: 980 },
  { name: 'Thu', listens: 278, likes: 390 },
  { name: 'Fri', listens: 189, likes: 480 },
  { name: 'Sat', listens: 239, likes: 380 },
  { name: 'Sun', listens: 349, likes: 430 },
];

interface ArtistDashboardProps {
  userTracks: Track[];
}

const ArtistDashboard: React.FC<ArtistDashboardProps> = ({ userTracks }) => {
  const totalListens = userTracks.length * 1250 + 4520;
  const totalFollowers = 842;

  const StatCard = ({ icon: Icon, label, value, trend }: any) => (
    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
          <Icon className="w-5 h-5 text-zinc-400" />
        </div>
        <span className="text-xs font-bold text-green-500">{trend}</span>
      </div>
      <p className="text-sm text-zinc-500 font-medium mb-1">{label}</p>
      <p className="text-2xl font-bold tabular-nums">{value}</p>
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black tracking-tight">Artist Dashboard</h2>
        <div className="flex gap-2">
          <button className="px-6 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-sm font-bold hover:bg-zinc-800 transition-colors">Export Stats</button>
          <button className="px-6 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors">Go Live</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Play} label="Total Streams" value={totalListens.toLocaleString()} trend="+12.5%" />
        <StatCard icon={Users} label="Followers" value={totalFollowers.toLocaleString()} trend="+4.2%" />
        <StatCard icon={Heart} label="Fan Likes" value="12.8k" trend="+8.1%" />
        <StatCard icon={Award} label="Pro Status" value="Active" trend="Top 5%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
          <h3 className="text-lg font-bold mb-8">Performance Over Time</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_ANALYTICS}>
                <defs>
                  <linearGradient id="colorListens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f1f1f" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#525252', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#525252', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#121212', border: '1px solid #27272a', borderRadius: '12px'}}
                  itemStyle={{color: '#fff'}}
                />
                <Area type="monotone" dataKey="listens" stroke="#ffffff" fillOpacity={1} fill="url(#colorListens)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8">
          <h3 className="text-lg font-bold mb-8">Your Top Tracks</h3>
          <div className="space-y-6">
            {userTracks.length > 0 ? (
              userTracks.slice(0, 5).map(track => (
                <div key={track.id} className="flex items-center gap-4">
                  <img src={track.coverUrl} className="w-12 h-12 rounded-lg object-cover" alt="" />
                  <div className="flex-1">
                    <p className="font-bold text-sm truncate">{track.title}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-zinc-600 uppercase">Streams</span>
                      <span className="text-xs text-zinc-400">1,204</span>
                    </div>
                  </div>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <Music className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
                <p className="text-sm text-zinc-500">Upload music to see insights.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistDashboard;
