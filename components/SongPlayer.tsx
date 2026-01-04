'use client'

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Share2, Volume2, Clock } from 'lucide-react';

interface SongPlayerProps {
  songId?: string;
  navigate: (path: string) => void;
}

export const SongPlayer: React.FC<SongPlayerProps> = ({ songId, navigate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [songData, setSongData] = useState<any>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const fetchSong = async () => {
      // Allow a demo mode
      if (!songId || songId === 'demo') {
        setSongData({
          recipientName: "Amanda",
          title: "A Song for Amanda",
          songFileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
          status: 'completed'
        });
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/song/${songId}`);
        if (!res.ok) {
            if (res.status === 404) throw new Error("Song not found.");
            throw new Error("Failed to load song.");
        }
        const data = await res.json();
        setSongData(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSong();
  }, [songId]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleShare = () => {
    let shareUrl = '';
    try {
      // Use the full order ID as the songId - that's what the API expects
      const baseUrl = window.location.origin;
      shareUrl = `${baseUrl}/song/${songId || 'demo'}`;
    } catch (e) {
      shareUrl = window.location.href;
    }

    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl)
        .then(() => alert("Link copied to clipboard!"))
        .catch(() => alert("Could not auto-copy. Share this link: " + shareUrl));
    } else {
      alert("Share this link: " + shareUrl);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <div className="animate-spin text-primary text-4xl">⌛</div>
      </div>
    );
  }

  if (error) {
     return (
        <div className="min-h-screen bg-secondary flex items-center justify-center p-4 text-center">
           <div>
               <div className="text-4xl mb-4">😕</div>
               <h1 className="font-serif text-2xl font-bold text-dark mb-2">Something went wrong</h1>
               <p className="text-medium mb-6">{error}</p>
               <button onClick={() => navigate('home')} className="text-primary underline hover:text-primary-dark">Return to Home</button>
           </div>
        </div>
     )
  }

  // Handle pending status
  if (songData?.status !== 'completed' && songData?.status !== 'delivered' && songId !== 'demo') {
      return (
          <div className="min-h-screen bg-secondary flex items-center justify-center p-4 text-center">
             <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg max-w-md w-full border border-border">
                 <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                    <Clock size={36} />
                 </div>
                 <h1 className="font-serif text-2xl font-bold text-dark mb-4">Production in Progress</h1>
                 <p className="text-medium mb-8 leading-relaxed">
                    Our artists are currently crafting the song for <span className="font-semibold text-primary">{songData?.recipientName || 'your loved one'}</span>. 
                    <br/><br/>
                    You will receive an email as soon as it is ready for listening (typically within 5 days).
                 </p>
                 <div className="flex flex-col gap-3">
                   <button onClick={() => navigate('home')} className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-medium transition-colors">
                      Return Home
                   </button>
                   <button onClick={() => window.location.reload()} className="text-sm text-medium hover:text-primary transition-colors">
                      Check Again
                   </button>
                 </div>
             </div>
          </div>
      )
  }

  // Generate proper song URL for sharing
  const getShareUrl = () => {
    const baseUrl = window.location.origin;
    // Use the full order ID - that's what the API expects
    return `${baseUrl}/song/${songId || 'demo'}`;
  };

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl">
        {/* Vinyl-style Album Art */}
        <div className="w-80 h-80 mx-auto mb-8 relative">
          {/* Vinyl Record */}
          <div 
            className={`w-full h-full rounded-full bg-gradient-to-br from-gray-900 via-black to-gray-800 shadow-2xl relative overflow-hidden border-8 border-gray-600 transition-transform duration-700 ${isPlaying ? 'animate-spin' : ''}`}
            style={{
              background: `
                radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, transparent 50%),
                radial-gradient(circle at 70% 70%, rgba(255,255,255,0.1) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, #000 0%, #111 25%, #000 50%, #111 75%, #000 100%)
              `,
              animationDuration: isPlaying ? '4s' : '0s'
            }}
          >
            {/* Vinyl Grooves */}
            <div className="absolute inset-4 rounded-full border border-gray-700/30"></div>
            <div className="absolute inset-8 rounded-full border border-gray-700/20"></div>
            <div className="absolute inset-12 rounded-full border border-gray-700/15"></div>
            <div className="absolute inset-16 rounded-full border border-gray-700/10"></div>
            <div className="absolute inset-20 rounded-full border border-gray-700/5"></div>
            
            {/* Clean Center Logo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-36 h-36 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img 
                  src="https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/BelovedSong_Logo.png"
                  alt="Beloved Song Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark mb-2">{songData.title}</h1>
          <p className="text-accent font-medium">Created for {songData.recipientName}</p>
        </div>

        {/* Player Controls */}
        <div className="bg-white border-2 border-border rounded-2xl p-6 shadow-lg mb-8">
          <audio 
            ref={audioRef}
            src={songData.songFileUrl}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
            preload="metadata"
          />

          <div className="flex items-center gap-6">
            <button 
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center shadow-md transition-all hover:scale-105 shrink-0"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>

            <div className="flex-grow space-y-2">
              <input 
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-medium font-medium">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2">
               <Volume2 size={18} className="text-medium" />
               <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-border rounded-lg accent-primary"
               />
            </div>
          </div>
        </div>

        {/* Share Actions */}
        <div className="text-center">
          <p className="text-accent text-sm mb-4">Share this special song:</p>
          <div className="flex justify-center gap-4">
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 px-6 py-2.5 bg-white border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              <Share2 size={16} /> Copy Link
            </button>
            <a 
              href={`mailto:?subject=A Song for You&body=Hey, listen to this song created just for you: ${getShareUrl()}`}
              className="flex items-center gap-2 px-6 py-2.5 bg-white border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              📧 Email
            </a>
          </div>
        </div>
        
        <div className="mt-12 text-center">
             <button onClick={() => navigate('home')} className="text-medium text-sm hover:text-dark underline">Create another song</button>
        </div>
      </div>
    </div>
  );
};
