
import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, Music, Image as ImageIcon, CheckCircle, Loader2, Play, Pause } from 'lucide-react';
import { Track } from '../types';
import { geminiService } from '../services/geminiService';

interface UploadModalProps {
  onClose: () => void;
  onUploadComplete: (track: Track) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ onClose, onUploadComplete }) => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [coverUrl, setCoverUrl] = useState<string>('https://picsum.photos/seed/placeholder/400/400');
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiData, setAiData] = useState<{ genre?: string; mood?: string; tags?: string[] }>({});
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  
  const audioPreviewRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (coverUrl && !coverUrl.includes('picsum')) URL.revokeObjectURL(coverUrl);
    };
  }, []);

  const handleAudioChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAudioFile(file);
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      setTitle(file.name.split('.')[0]);
      
      // Auto-analyze with AI
      setIsAnalyzing(true);
      const result = await geminiService.analyzeTrack(file.name, artist || "Unknown Artist");
      setAiData(result);
      setIsAnalyzing(false);
    }
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      setCoverUrl(URL.createObjectURL(file));
    }
  };

  const handlePublish = () => {
    if (!audioFile || !title) return;
    
    const newTrack: Track = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      artist: artist || "Unknown Artist",
      coverUrl,
      audioUrl,
      duration: 180, // For demo, assuming 3:00
      likes: 0,
      genre: aiData.genre,
      isLocal: true
    };
    
    onUploadComplete(newTrack);
  };

  const togglePreview = () => {
    if (audioPreviewRef.current) {
      if (isPreviewPlaying) {
        audioPreviewRef.current.pause();
      } else {
        audioPreviewRef.current.play();
      }
      setIsPreviewPlaying(!isPreviewPlaying);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-[#121212] border border-zinc-800 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        {/* Left Side: Preview */}
        <div className="w-full md:w-1/2 bg-zinc-900/50 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-zinc-800">
          <div className="relative group mb-6">
            <img src={coverUrl} className="w-64 h-64 rounded-2xl object-cover shadow-2xl border border-zinc-800" alt="Preview" />
            <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl cursor-pointer">
              <ImageIcon className="w-8 h-8 text-white" />
              <input type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
            </label>
          </div>
          
          {audioUrl ? (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xl truncate max-w-[200px]">{title || "Untitled Track"}</h3>
                  <p className="text-zinc-500 text-sm">{artist || "Add Artist Name"}</p>
                </div>
                <button 
                  onClick={togglePreview}
                  className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                >
                  {isPreviewPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                </button>
              </div>
              <audio 
                ref={audioPreviewRef} 
                src={audioUrl} 
                className="hidden" 
                onEnded={() => setIsPreviewPlaying(false)}
              />
              <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full bg-white transition-all ${isPreviewPlaying ? 'w-1/2' : 'w-0'}`} />
              </div>
            </div>
          ) : (
            <div className="text-center text-zinc-500">
              <Music className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>Select an audio file to see preview</p>
            </div>
          )}
        </div>

        {/* Right Side: Inputs */}
        <div className="w-full md:w-1/2 p-8 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Publish Track</h2>
            <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors"><X className="w-6 h-6" /></button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase mb-2">Audio File</label>
              {!audioFile ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-zinc-800 rounded-2xl hover:border-zinc-700 hover:bg-zinc-900/50 cursor-pointer transition-all">
                  <Upload className="w-6 h-6 text-zinc-500 mb-2" />
                  <span className="text-sm text-zinc-400">Drag & drop or browse</span>
                  <input type="file" accept="audio/*" onChange={handleAudioChange} className="hidden" />
                </label>
              ) : (
                <div className="flex items-center gap-3 p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <div className="w-10 h-10 bg-green-500/10 text-green-500 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="flex-1 truncate">
                    <p className="text-sm font-medium truncate">{audioFile.name}</p>
                    <p className="text-xs text-zinc-500">{(audioFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                  <button onClick={() => { setAudioFile(null); setAudioUrl(''); }} className="text-zinc-500 hover:text-white">Replace</button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase mb-2">Track Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Midnight City"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:border-zinc-600 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 uppercase mb-2">Artist Name</label>
                <input 
                  type="text" 
                  value={artist} 
                  onChange={(e) => setArtist(e.target.value)}
                  placeholder="Solar Pulse"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:border-zinc-600 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase mb-2">AI Analysis & Tags</label>
              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl min-h-[100px] relative">
                {isAnalyzing ? (
                  <div className="flex flex-col items-center justify-center py-4 text-zinc-500">
                    <Loader2 className="w-5 h-5 animate-spin mb-2" />
                    <span className="text-xs">Analyzing track metadata...</span>
                  </div>
                ) : aiData.genre ? (
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white border border-white/20">Genre: {aiData.genre}</span>
                      <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white border border-white/20">Mood: {aiData.mood}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {aiData.tags?.map(tag => (
                        <span key={tag} className="text-xs text-zinc-500">#{tag}</span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-600 italic">Select an audio file to generate AI tags and genre classification.</p>
                )}
              </div>
            </div>
          </div>

          <button 
            disabled={!audioFile || !title}
            onClick={handlePublish}
            className={`w-full py-4 rounded-2xl font-bold transition-all transform active:scale-[0.98] ${!audioFile || !title ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed' : 'bg-white text-black hover:bg-zinc-200 shadow-xl'}`}
          >
            PUBLISH TO ALSLIME
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
