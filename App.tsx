
import React, { useState, useEffect, useRef } from 'react';
import { Home, Compass, Library, Heart, PlusCircle, LayoutDashboard, Search, Play, Pause, SkipBack, SkipForward, Volume2, Music, Upload, CheckCircle, BarChart3, Settings, LogOut, User as UserIcon } from 'lucide-react';
import { Track, User, Playlist, AnalyticsData } from './types';
import { geminiService } from './services/geminiService';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import Discover from './components/Discover';
import ArtistDashboard from './components/ArtistDashboard';
import UploadModal from './components/UploadModal';
import AuthScreen from './components/AuthScreen';

const MOCK_TRACKS: Track[] = [
  { id: '1', title: 'Infinite Echoes', artist: 'Solara', coverUrl: 'https://picsum.photos/seed/track1/400/400', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: 312, likes: 1205 },
  { id: '2', title: 'Neon Pulse', artist: 'Cypher', coverUrl: 'https://picsum.photos/seed/track2/400/400', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: 245, likes: 890 },
  { id: '3', title: 'Midnight Drift', artist: 'Luna', coverUrl: 'https://picsum.photos/seed/track3/400/400', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: 189, likes: 4500 },
  { id: '4', title: 'Quartz Dreams', artist: 'Prism', coverUrl: 'https://picsum.photos/seed/track4/400/400', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: 275, likes: 540 },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'home' | 'discover' | 'library' | 'liked' | 'dashboard'>('home');
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [userTracks, setUserTracks] = useState<Track[]>([]);
  const [allTracks, setAllTracks] = useState<Track[]>(MOCK_TRACKS);

  const handleTrackSelect = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleUploadComplete = (newTrack: Track) => {
    setUserTracks([newTrack, ...userTracks]);
    setAllTracks([newTrack, ...allTracks]);
    setIsUploadOpen(false);
  };

  const handleLikeTrack = (trackId: string) => {
    if (!currentUser) return;
    const isLiked = currentUser.likedTracks.includes(trackId);
    setCurrentUser({
      ...currentUser,
      likedTracks: isLiked 
        ? currentUser.likedTracks.filter(id => id !== trackId)
        : [...currentUser.likedTracks, trackId]
    });
  };

  if (!currentUser) {
    return <AuthScreen onLogin={setCurrentUser} />;
  }

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white selection:bg-white/20">
      {/* Sidebar */}
      <Sidebar 
        currentView={view} 
        setView={setView} 
        user={currentUser} 
        onUpload={() => setIsUploadOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 px-8 pt-8 relative">
        <header className="flex justify-between items-center mb-10 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-md z-10 py-4 -mx-8 px-8">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search artists, songs, podcasts..." 
              className="w-full bg-zinc-900 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-zinc-700 placeholder-zinc-500 outline-none transition-all"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentUser(null)}
              className="p-2 hover:bg-zinc-800 rounded-full transition-colors"
            >
              <LogOut className="w-5 h-5 text-zinc-400" />
            </button>
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden">
              {currentUser.avatar ? <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" /> : <UserIcon className="w-6 h-6" />}
            </div>
          </div>
        </header>

        {view === 'home' && (
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-6">Welcome Back, {currentUser.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {allTracks.slice(0, 4).map(track => (
                  <TrackCard key={track.id} track={track} onPlay={() => handleTrackSelect(track)} isCurrent={currentTrack?.id === track.id} />
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-2xl font-bold mb-6">New Releases</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {allTracks.map(track => (
                  <TrackCard key={track.id} track={track} onPlay={() => handleTrackSelect(track)} isCurrent={currentTrack?.id === track.id} />
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'discover' && <Discover tracks={allTracks} onPlay={handleTrackSelect} currentTrackId={currentTrack?.id} />}
        
        {view === 'library' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Your Library</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {userTracks.length > 0 ? (
                userTracks.map(track => (
                  <TrackCard key={track.id} track={track} onPlay={() => handleTrackSelect(track)} isCurrent={currentTrack?.id === track.id} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-zinc-800 rounded-2xl">
                  <p className="text-zinc-500 mb-4">No music uploaded yet.</p>
                  <button onClick={() => setIsUploadOpen(true)} className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-colors">Upload your first track</button>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'liked' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Liked Songs</h2>
            <div className="space-y-2">
              {allTracks.filter(t => currentUser.likedTracks.includes(t.id)).map((track, idx) => (
                <div key={track.id} className="group flex items-center gap-4 p-3 hover:bg-zinc-900 rounded-lg transition-colors cursor-pointer" onClick={() => handleTrackSelect(track)}>
                  <span className="w-4 text-zinc-500 text-sm">{idx + 1}</span>
                  <img src={track.coverUrl} className="w-10 h-10 rounded shadow-md" alt="" />
                  <div className="flex-1">
                    <p className={`font-medium text-sm ${currentTrack?.id === track.id ? 'text-green-500' : 'text-white'}`}>{track.title}</p>
                    <p className="text-xs text-zinc-400">{track.artist}</p>
                  </div>
                  <Heart className="w-4 h-4 fill-white text-white" />
                  <span className="text-xs text-zinc-500 tabular-nums">{Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}</span>
                </div>
              ))}
              {currentUser.likedTracks.length === 0 && (
                <div className="text-center py-20 text-zinc-500">You haven't liked any songs yet.</div>
              )}
            </div>
          </div>
        )}

        {view === 'dashboard' && <ArtistDashboard userTracks={userTracks} />}
      </main>

      {/* Global Player */}
      {currentTrack && (
        <Player 
          track={currentTrack} 
          isPlaying={isPlaying} 
          setIsPlaying={setIsPlaying} 
          isLiked={currentUser.likedTracks.includes(currentTrack.id)}
          onLike={() => handleLikeTrack(currentTrack.id)}
        />
      )}

      {/* Modals */}
      {isUploadOpen && (
        <UploadModal 
          onClose={() => setIsUploadOpen(false)} 
          onUploadComplete={handleUploadComplete} 
        />
      )}
    </div>
  );
};

// Sub-components defined here to keep logic cohesive for this demo size

const Sidebar: React.FC<{ 
  currentView: string, 
  setView: (v: any) => void, 
  user: User, 
  onUpload: () => void 
}> = ({ currentView, setView, user, onUpload }) => {
  const NavItem = ({ icon: Icon, label, id, active }: any) => (
    <button 
      onClick={() => setView(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${active ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'}`}
    >
      <Icon className={`w-5 h-5 ${active ? 'text-white' : ''}`} />
      {label}
    </button>
  );

  return (
    <aside className="w-64 border-r border-zinc-900 flex flex-col p-4">
      <div className="px-4 mb-10 flex items-center gap-2">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-black rounded-full" />
        </div>
        <span className="text-xl font-bold tracking-tighter">ALSLIME</span>
      </div>

      <nav className="flex-1 space-y-1">
        <NavItem icon={Home} label="Home" id="home" active={currentView === 'home'} />
        <NavItem icon={Compass} label="Discover" id="discover" active={currentView === 'discover'} />
        <NavItem icon={Library} label="Your Library" id="library" active={currentView === 'library'} />
        <NavItem icon={Heart} label="Liked Songs" id="liked" active={currentView === 'liked'} />
      </nav>

      <div className="pt-4 border-t border-zinc-900 mt-4 space-y-1">
        {user.role === 'artist' && (
          <>
            <NavItem icon={LayoutDashboard} label="Artist Dashboard" id="dashboard" active={currentView === 'dashboard'} />
            <button 
              onClick={onUpload}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-zinc-500 hover:text-white hover:bg-zinc-900/50"
            >
              <PlusCircle className="w-5 h-5" />
              Upload Track
            </button>
          </>
        )}
        <NavItem icon={Settings} label="Settings" id="settings" active={currentView === 'settings'} />
      </div>
      
      <div className="mt-8 px-4 py-6 bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl border border-zinc-800">
        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Pro Plan</p>
        <p className="text-sm font-medium mb-4">Unlock advanced AI analytics & distribution.</p>
        <button className="w-full py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-zinc-200 transition-colors">UPGRADE NOW</button>
      </div>
    </aside>
  );
};

const TrackCard: React.FC<{ track: Track, onPlay: () => void, isCurrent: boolean }> = ({ track, onPlay, isCurrent }) => (
  <div className="group cursor-pointer" onClick={onPlay}>
    <div className="relative aspect-square mb-4 rounded-xl overflow-hidden shadow-2xl">
      <img src={track.coverUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={track.title} />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-xl">
          <Play className="w-6 h-6 text-black fill-black ml-1" />
        </div>
      </div>
      {isCurrent && (
        <div className="absolute bottom-2 right-2 bg-green-500 p-1.5 rounded-full shadow-lg">
          <Volume2 className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
    <h3 className={`font-semibold truncate mb-1 ${isCurrent ? 'text-green-500' : 'text-white'}`}>{track.title}</h3>
    <p className="text-zinc-500 text-sm truncate">{track.artist}</p>
  </div>
);

export default App;
