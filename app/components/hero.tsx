'use client'
import React, { useState } from 'react';
import { Search, Music, Sparkles, ArrowRight, PlayCircle } from 'lucide-react';

function HeroSection() {
  const [url, setUrl] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleConvert = () => {
    if (!url) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto text-center space-y-10 py-12 md:py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* 1. Header / Logo Area */}
      <div className="space-y-6">
        {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-green-400 tracking-wide uppercase mb-4 hover:bg-white/10 transition-colors cursor-default">
          <Sparkles className="w-3 h-3" />
          <span>V1.0 Now Live</span>
        </div> */}

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white">
          Yt<span className='text-transparent bg-clip-text bg-gradient-to-br text-white'>2</span><span className="text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-green-600">Sptfy</span>
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed">
          Transform your YouTube experience. Paste a link below to instantly generate a matching Spotify playlist.
        </p>
      </div>

      {/* 2. Main Input Action Area */}
      <div className="relative max-w-2xl mx-auto w-full group">
        
        {/* Glow Effect behind input */}
        <div 
          className={`absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 ${isFocused ? 'opacity-60 blur-md' : ''}`}
        ></div>

        <div className="relative flex items-center">
          {/* Input Icon */}
          <div className="absolute left-6 text-neutral-500 pointer-events-none transition-colors group-focus-within:text-green-400">
            <Search className="w-6 h-6" />
          </div>

          {/* Input Field */}
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Paste your YouTube link here..."
            className="w-full bg-neutral-900/90 backdrop-blur-xl border border-white/10 text-white placeholder:text-neutral-600 px-16 py-6 rounded-full text-lg shadow-2xl focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
          />

          {/* Clear Button (Visible when typing) */}
          {url && (
            <button 
              onClick={() => setUrl('')}
              className="absolute right-6 p-2 text-neutral-500 hover:text-white transition-colors"
            >
              <span className="sr-only">Clear</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          )}
        </div>
      </div>

      {/* 3. Action Button */}
      <div>
        <button
          onClick={handleConvert}
          disabled={!url || isLoading}
          className={`
            group relative inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-lg tracking-wide transition-all duration-300
            ${!url 
              ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' 
              : 'bg-green-500 hover:bg-green-400 text-neutral-950 hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(34,197,94,0.6)]'
            }
          `}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
              <span>Searching...</span>
            </>
          ) : (
            <>
              <span>Find on Spotify</span>
              <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${url ? 'group-hover:translate-x-1' : ''}`} />
            </>
          )}
        </button>
      </div>

      {/* 4. Supported Platforms (Social Proof) */}
      <div className="pt-10 flex flex-col items-center gap-4 opacity-50 hover:opacity-100 transition-opacity duration-500">
        <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">Supported Platforms</span>
        <div className="flex gap-6 items-center grayscale hover:grayscale-0 transition-all duration-500">
          {/* YouTube Logo (Simple SVG representation) */}
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-red-600 rounded-lg flex items-center justify-center">
                <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[6px] border-l-white border-b-[3px] border-b-transparent ml-0.5"></div>
             </div>
             <span className="font-semibold text-neutral-300">YouTube</span>
          </div>
          <span className="text-neutral-700 text-xl">/</span>
          {/* Spotify Logo (Simple SVG representation) */}
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="black"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
             </div>
             <span className="font-semibold text-neutral-300">Spotify</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;