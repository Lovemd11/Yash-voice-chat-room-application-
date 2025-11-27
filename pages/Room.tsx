
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";
import { Mic, MicOff, MessageSquare, Gift, MoreHorizontal, X, Minimize2, Share2, Music, Swords, Crown, Lock, Copy, Medal, UserPlus, Coins, Clapperboard, PlayCircle, Film, Shield, Zap, Flame, Hexagon, Hash, Youtube, Search, Link2, Loader2, Gamepad2, ChevronDown, Edit3, Send, Settings, UserMinus, LogOut, Plus, Unlock, Volume2, VolumeX, XCircle, Megaphone, Image as ImageIcon, Tag, Check, CheckCircle2, Star, Sparkles, Rocket, Smile, Gem, Trophy, Skull } from 'lucide-react';
import { MicSeat, User } from '../types';
import { useToast } from '../contexts/ToastContext';

// Helper to calculate ID Level based on ID length/value
const getIdLevel = (id: string): number => {
  if (id === '888888') return 100; // Special Case
  const len = id.length;
  if (len <= 4) return 99;
  if (len === 5) return 80;
  if (len === 6) return 60;
  return 10;
};

// Helper to extract YouTube ID
const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

// --- ID Level Badge Component ---
const IdLevelBadge = ({ id }: { id: string }) => {
  const level = getIdLevel(id);
  
  let config = {
    bg: "bg-gray-800",
    text: "text-gray-400",
    border: "border-gray-600",
    label: "COMMON",
    glow: ""
  };

  if (level >= 99) {
    config = {
      bg: "bg-gradient-to-r from-red-900 to-black",
      text: "text-red-500",
      border: "border-red-500",
      label: "MYTHIC ID",
      glow: "shadow-[0_0_15px_rgba(239,68,68,0.6)]"
    };
  } else if (level >= 80) {
    config = {
      bg: "bg-gradient-to-r from-yellow-700 to-yellow-900",
      text: "text-yellow-400",
      border: "border-yellow-500",
      label: "LEGEND ID",
      glow: "shadow-[0_0_10px_rgba(234,179,8,0.5)]"
    };
  } else if (level >= 60) {
    config = {
      bg: "bg-gradient-to-r from-purple-800 to-indigo-900",
      text: "text-purple-300",
      border: "border-purple-400",
      label: "EPIC ID",
      glow: "shadow-[0_0_8px_rgba(168,85,247,0.4)]"
    };
  }

  return (
    <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md border ${config.bg} ${config.border} ${config.glow} shadow-sm`}>
      <Hash size={10} className={config.text} />
      <span className={`text-[8px] font-black tracking-wider ${config.text}`}>{config.label}</span>
      <span className={`text-[8px] font-bold text-white ml-0.5 bg-white/20 px-1 rounded-sm`}>Lv.{level}</span>
    </div>
  );
};

// --- Premium Level "SVGA" Component ---
const PremiumLevelBadge = ({ level, size = "sm" }: { level: number, size?: "sm" | "md" | "lg" }) => {
  let tierConfig = {
    bg: "bg-gray-500",
    border: "border-gray-300",
    icon: <Shield size={size === 'sm' ? 8 : 12} className="text-white" />,
    effect: "",
    textColor: "text-white"
  };

  if (level >= 1 && level <= 10) {
    tierConfig = {
      bg: "bg-gradient-to-br from-stone-400 to-stone-600",
      border: "border-stone-300",
      icon: <Shield size={size === 'sm' ? 8 : 12} className="text-stone-100" />,
      effect: "",
      textColor: "text-stone-100"
    };
  } else if (level >= 11 && level <= 30) {
    tierConfig = {
      bg: "bg-gradient-to-br from-blue-400 to-blue-600",
      border: "border-blue-200",
      icon: <Hexagon size={size === 'sm' ? 8 : 12} className="text-white" />,
      effect: "shadow-[0_0_10px_rgba(59,130,246,0.4)]",
      textColor: "text-white"
    };
  } else if (level >= 31 && level <= 60) {
    tierConfig = {
      bg: "bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600",
      border: "border-yellow-200",
      icon: <Crown size={size === 'sm' ? 8 : 12} className="text-white" />,
      effect: "shadow-[0_0_15px_rgba(234,179,8,0.6)] animate-shimmer bg-[length:200%_100%]",
      textColor: "text-white"
    };
  } else if (level >= 61 && level <= 90) {
    tierConfig = {
      bg: "bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-purple-800",
      border: "border-fuchsia-300",
      icon: <Zap size={size === 'sm' ? 8 : 12} className="text-white fill-white" />,
      effect: "shadow-[0_0_20px_rgba(192,38,211,0.8)] ring-2 ring-fuchsia-400/50",
      textColor: "text-white"
    };
  } else if (level >= 91) {
    tierConfig = {
      bg: "bg-black",
      border: "border-red-500",
      icon: <Flame size={size === 'sm' ? 8 : 12} className="text-yellow-400 fill-yellow-400" />,
      effect: "shadow-[0_0_25px_rgba(239,68,68,0.9)]",
      textColor: "text-yellow-400"
    };
  }

  const containerSize = size === 'sm' ? "h-4 px-1.5" : size === 'md' ? "h-6 px-3" : "h-8 px-4";
  const textSize = size === 'sm' ? "text-[8px]" : size === 'md' ? "text-xs" : "text-sm";

  return (
    <div className={`relative inline-flex items-center justify-center rounded-full ${tierConfig.bg} ${tierConfig.border} border ${tierConfig.effect} ${containerSize} overflow-hidden group`}>
      {level > 60 && (
        <div className="absolute inset-[-200%] animate-spin-slow opacity-30">
           <div className={`w-full h-full ${level > 90 ? 'conic-gradient-legendary' : 'conic-gradient-blue'}`}></div>
        </div>
      )}
      {level > 30 && level <= 60 && (
        <div className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shimmer"></div>
      )}
      <div className="relative z-10 flex items-center gap-1">
        <span className={`${level > 90 ? 'animate-pulse' : ''}`}>{tierConfig.icon}</span>
        <span className={`${textSize} font-black italic ${tierConfig.textColor} drop-shadow-md`}>
          Lv.{level}
        </span>
      </div>
      {level > 90 && (
        <>
          <div className="absolute top-0 left-1/4 w-1 h-1 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
          <div className="absolute bottom-0 right-1/4 w-1 h-1 bg-red-500 rounded-full animate-pulse opacity-75"></div>
        </>
      )}
    </div>
  );
};


// --- 3D SVG Frame Component ---
const Avatar3DFrame = ({ children, className }: { children?: React.ReactNode, className?: string }) => (
  <div className={`relative flex items-center justify-center perspective-[800px] ${className}`}>
    <div className="absolute inset-[-25%] rounded-full border-[3px] border-cyan-400/60 animate-spin-slow" style={{transformStyle: 'preserve-3d', transform: 'rotateX(70deg)'}}></div>
    <div className="absolute inset-[-25%] rounded-full border-[3px] border-pink-500/60 animate-spin-reverse" style={{transformStyle: 'preserve-3d', transform: 'rotateY(70deg)'}}></div>
    <div className="absolute inset-[-15%] border border-white/20 rounded-full animate-ping opacity-20"></div>
    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 to-purple-600/30 rounded-full blur-md opacity-50 animate-pulse"></div>
    <div className="relative z-10 animate-float">
        {children}
    </div>
  </div>
);

// --- Welcome Banner Component ---
const WelcomeBanner = () => (
  <div className="w-full mb-4 px-2 animate-fade-in">
    <div className="relative w-full h-20 rounded-xl overflow-hidden border-2 border-yellow-500/50 shadow-[0_0_20px_rgba(234,179,8,0.4)] bg-black group">
       {/* SVG Animation - Simulating High Quality GIF */}
       <svg className="w-full h-full" viewBox="0 0 300 70" preserveAspectRatio="none">
          <defs>
             <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#854d0e" />
                <stop offset="50%" stopColor="#fcd34d" />
                <stop offset="100%" stopColor="#854d0e" />
                <animate attributeName="x1" from="-100%" to="100%" dur="2s" repeatCount="indefinite" />
                <animate attributeName="x2" from="0%" to="200%" dur="2s" repeatCount="indefinite" />
             </linearGradient>
             <filter id="glow">
                <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
             </filter>
             <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
             </pattern>
          </defs>
          
          {/* Background Layers */}
          <rect width="100%" height="100%" fill="black" />
          <rect width="100%" height="100%" fill="url(#grid)" opacity="0.5" />
          
          {/* Moving Particles */}
          {Array.from({length: 40}).map((_, i) => (
              <circle key={i} r={Math.random() * 2} fill={Math.random() > 0.5 ? "#fbbf24" : "#ffffff"}>
                  <animate attributeName="cx" values={`${Math.random()*300};${Math.random()*300}`} dur={`${1+Math.random()*4}s`} repeatCount="indefinite" />
                  <animate attributeName="cy" values={`${Math.random()*70};${Math.random()*70}`} dur={`${1+Math.random()*4}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite" begin={`${Math.random()}s`} />
              </circle>
          ))}
          
          {/* Main Text */}
          <text x="50%" y="30%" textAnchor="middle" fill="#fbbf24" fontSize="10" letterSpacing="4" opacity="0.9" fontWeight="bold" fontFamily="monospace">WELCOME TO</text>
          
          <text x="50%" y="65%" textAnchor="middle" fill="url(#goldGradient)" fontSize="18" fontWeight="900" letterSpacing="1" filter="url(#glow)" style={{textTransform: 'uppercase'}}>
             YASH VOICE CHAT ROOM
          </text>
          
          {/* Scanning Line */}
          <rect x="0" y="0" width="5" height="100%" fill="white" opacity="0.1">
             <animate attributeName="x" from="-10" to="310" dur="1.5s" repeatCount="indefinite" />
          </rect>

          {/* Border Glow Pulse */}
          <rect x="2" y="2" width="296" height="66" rx="8" fill="none" stroke="url(#goldGradient)" strokeWidth="2" opacity="0.5">
             <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
          </rect>
       </svg>
    </div>
  </div>
);

// --- PK Scoreboard Component ---
const PKScoreboard = ({ scores, timeLeft, status }: { scores: { blue: number, red: number }, timeLeft: number, status: string }) => {
    // Format timer MM:SS
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    // Calculate percentage for progress bar (50% default)
    const total = scores.blue + scores.red;
    const bluePercent = total === 0 ? 50 : Math.min(90, Math.max(10, (scores.blue / total) * 100));
    
    // Low time warning (last 10 seconds)
    const isLowTime = status === 'active' && timeLeft <= 10;

    return (
        <div className="w-full mb-4 px-2 animate-slide-down">
            {/* Main PK Container */}
            <div className="bg-black/80 rounded-2xl border border-yellow-500/30 overflow-visible relative shadow-lg shadow-black/50 mt-4">
                {/* Background VS effect */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none overflow-hidden rounded-2xl">
                     <span className="text-6xl font-black text-white italic tracking-tighter">VS</span>
                </div>

                <div className="p-3 pt-6 flex items-center justify-between relative z-10">
                    
                    {/* Blue Team Score */}
                    <div className="flex flex-col items-center gap-1 w-20">
                         <span className="text-3xl font-black text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.8)]">{scores.blue}</span>
                         <div className="flex -space-x-2">
                             <div className="w-8 h-8 rounded-full border-2 border-blue-500 bg-gray-800 overflow-hidden"><img src="https://picsum.photos/50?random=b1" className="w-full h-full object-cover"/></div>
                             <div className="w-8 h-8 rounded-full border-2 border-blue-500 bg-gray-800 overflow-hidden scale-90 opacity-80"><img src="https://picsum.photos/50?random=b2" className="w-full h-full object-cover"/></div>
                         </div>
                    </div>

                    {/* Center Timer & Progress */}
                    <div className="flex-1 px-2 flex flex-col items-center -mt-8">
                         {/* Prominent Timer */}
                         <div className="relative mb-3 z-20">
                             <div className={`absolute inset-0 bg-black rounded-xl border-2 ${isLowTime ? 'border-red-500 animate-pulse shadow-[0_0_20px_red]' : 'border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]'} transform -skew-x-12`}></div>
                             <div className="relative px-6 py-2 flex items-center gap-3">
                                 <Swords size={20} className={`${isLowTime ? 'text-red-500 animate-bounce' : 'text-yellow-400 animate-pulse'}`}/> 
                                 <span className={`font-mono font-black text-2xl tracking-widest ${isLowTime ? 'text-red-500' : 'text-white'}`}>
                                     {status === 'punish' ? 'PUNISH' : timeString}
                                 </span>
                             </div>
                         </div>
                         
                         {/* PK Bar */}
                         <div className="w-full h-5 bg-gray-900 rounded-full overflow-hidden relative border-2 border-white/20 shadow-inner">
                             {/* Blue Side */}
                             <div 
                                className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-blue-800 via-blue-500 to-cyan-400 transition-all duration-500 ease-out flex items-center justify-end pr-1 shadow-[0_0_10px_cyan]"
                                style={{ width: `${bluePercent}%` }}
                             >
                                 <div className="w-1 h-full bg-white/50 blur-[1px]"></div>
                             </div>
                             {/* Red Side */}
                             <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-l from-red-800 via-red-500 to-orange-400 -z-10"></div>
                             
                             {/* Center Marker */}
                             <div className="absolute top-0 bottom-0 left-[50%] w-0.5 bg-white/50 z-20"></div>

                             {/* Moving Flame/Clash Point */}
                             <div 
                                className="absolute top-1/2 -translate-y-1/2 w-8 h-8 z-30 transition-all duration-500 ease-out flex items-center justify-center filter drop-shadow-[0_0_5px_rgba(0,0,0,0.5)]"
                                style={{ left: `calc(${bluePercent}% - 16px)` }}
                             >
                                 <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-30"></div>
                                 <div className="w-6 h-6 bg-white rounded-full border-2 border-yellow-500 flex items-center justify-center shadow-[0_0_10px_white]">
                                     <Swords size={12} className="text-black" />
                                 </div>
                             </div>
                         </div>
                         
                         <span className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded-full">
                             {status === 'active' ? 'Battle in Progress' : 'Punishment Time'}
                         </span>
                    </div>

                    {/* Red Team Score */}
                    <div className="flex flex-col items-center gap-1 w-20">
                         <span className="text-3xl font-black text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">{scores.red}</span>
                         <div className="flex -space-x-2 flex-row-reverse">
                             <div className="w-8 h-8 rounded-full border-2 border-red-500 bg-gray-800 overflow-hidden"><img src="https://picsum.photos/50?random=r1" className="w-full h-full object-cover"/></div>
                             <div className="w-8 h-8 rounded-full border-2 border-red-500 bg-gray-800 overflow-hidden scale-90 opacity-80"><img src="https://picsum.photos/50?random=r2" className="w-full h-full object-cover"/></div>
                         </div>
                    </div>
                </div>

                {/* Punishment Overlay */}
                {status === 'punish' && (
                    <div className="absolute inset-0 bg-black/90 z-40 flex items-center justify-center flex-col animate-fade-in rounded-2xl overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
                        <Skull size={48} className="text-red-500 mb-2 animate-bounce drop-shadow-[0_0_15px_red]" />
                        <h3 className="text-red-500 font-black text-2xl uppercase tracking-widest drop-shadow-[0_2px_0_rgba(255,255,255,0.1)] mb-1">Punishment</h3>
                        <p className="text-sm text-gray-400 font-bold">Loser must do a dare!</p>
                    </div>
                )}
            </div>
        </div>
    )
}

// Components for the room
const Avatar = ({ src, size = "md", border = false, pkTeam }: { src: string, size?: "sm" | "md" | "lg" | "xl", border?: boolean, pkTeam?: 'blue' | 'red' }) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24"
  };
  
  let borderClasses = '';
  if (pkTeam === 'blue') borderClasses = 'border-2 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]';
  else if (pkTeam === 'red') borderClasses = 'border-2 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
  else if (border) borderClasses = 'border-2 border-yellow-400';

  return (
    <div className={`relative rounded-full overflow-hidden ${sizeClasses[size]} ${borderClasses}`}>
      <img src={src} className="w-full h-full object-cover" alt="avatar" />
    </div>
  );
};

const Seat: React.FC<{ seat: MicSeat, onClick: (seat: MicSeat) => void, onToggleMute?: (seat: MicSeat) => void, pkMode?: boolean }> = ({ seat, onClick, onToggleMute, pkMode }) => {
  const isHighLevel = seat.user && (seat.user.level || 0) >= 90;
  
  // Determine PK Team
  let pkTeam: 'blue' | 'red' | undefined = undefined;
  if (pkMode) {
      pkTeam = seat.index < 5 ? 'blue' : 'red';
  }

  return (
    <div className="flex flex-col items-center gap-1 min-w-[60px] relative z-10" onClick={() => onClick(seat)}>
      <div className="relative cursor-pointer transition-transform active:scale-95">
        
        {/* PK VS Icon in center gap (visual only handled by grid usually, but adding team badge here) */}
        {pkMode && seat.index === 2 && (
             <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 translate-x-1/2 z-0 opacity-20 hidden md:block">
                 <Swords size={40} className="text-white"/>
             </div>
        )}

        {seat.user ? (
          <>
            {isHighLevel ? (
                <Avatar3DFrame className="w-12 h-12">
                   <div className="relative w-full h-full">
                       <Avatar src={seat.user.avatar} size="md" />
                       {seat.user.isOnline && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full z-20 shadow-sm"></div>}
                   </div>
                </Avatar3DFrame>
            ) : (
                <div className="relative">
                    <Avatar src={seat.user.avatar} size="md" border={seat.volume > 0} pkTeam={pkTeam} />
                    {seat.user.isOnline && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full z-20 shadow-sm"></div>}
                </div>
            )}
            
            {/* Interactive Mute Toggle Button */}
            <button
                className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-sm z-40 hover:bg-gray-100 transition-colors border border-gray-200 cursor-pointer"
                onClick={(e) => {
                    e.stopPropagation();
                    if(onToggleMute) onToggleMute(seat);
                }}
            >
                {seat.isMuted ? <MicOff size={10} className="text-red-500" /> : <Mic size={10} className="text-green-500" />}
            </button>

            <div className={`absolute -top-3 -right-3 z-30 scale-75 flex flex-col items-end gap-0.5 ${isHighLevel ? 'translate-x-1 -translate-y-1' : ''}`}>
               <PremiumLevelBadge level={seat.user.level || 1} size="sm" />
               {getIdLevel(seat.user.id) >= 80 && (
                  <div className="scale-75 origin-right">
                     <IdLevelBadge id={seat.user.id} />
                  </div>
               )}
            </div>

            {/* Nameplate Rendering */}
            {seat.user.nameplate ? (
               <div className={`absolute -bottom-3 left-1/2 transform -translate-x-1/2 rounded-full backdrop-blur-sm z-20 ${seat.user.nameplate.css} px-2 py-0.5 border shadow-sm min-w-[60px] flex justify-center`}>
                   <span className={`text-[8px] whitespace-nowrap overflow-hidden text-ellipsis block ${seat.user.nameplate.text}`}>{seat.user.name}</span>
               </div>
            ) : (
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-black/40 px-2 rounded-full backdrop-blur-sm max-w-[60px] z-20">
                 <span className="text-[9px] text-white whitespace-nowrap overflow-hidden text-ellipsis block">{seat.user.name}</span>
              </div>
            )}
          </>
        ) : (
          <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors group ${pkTeam === 'blue' ? 'bg-blue-900/20 border-blue-500/30 hover:bg-blue-800/30' : pkTeam === 'red' ? 'bg-red-900/20 border-red-500/30 hover:bg-red-800/30' : 'bg-black/20 border-white/20 hover:bg-white/10'}`}>
             {seat.isLocked ? <Lock size={16} className="text-white/50" /> : <Plus size={16} className={`group-hover:text-white/80 ${pkTeam === 'blue' ? 'text-blue-400/50' : pkTeam === 'red' ? 'text-red-400/50' : 'text-white/30'}`} />}
          </div>
        )}
      </div>
    </div>
  );
};
// ... existing code ...
const generateSeats = (): MicSeat[] => {
  const seats: MicSeat[] = [];
  for (let i = 0; i < 10; i++) {
    const hasUser = i === 1 || i === 5 || i === 2;
    let level = 1;
    let nameplate = undefined;

    if (i === 1) {
      level = 75;
      nameplate = {
         css: 'bg-gradient-to-r from-yellow-100 via-yellow-300 to-yellow-100 border border-yellow-400 shadow-sm',
         text: 'text-yellow-900 font-bold'
      };
    }
    if (i === 2) level = 45;
    if (i === 5) level = 12;

    // Generate Random Unique ID for non-host
    // Use timestamp + random to ensure uniqueness
    const randomId = Math.floor(Math.random() * 900000 + 100000).toString();

    seats.push({
      index: i,
      user: hasUser ? {
        id: randomId,
        name: `User ${randomId.slice(-4)}`,
        avatar: `https://picsum.photos/100/100?random=${100+i}`,
        level: level,
        nameplate: nameplate,
        vipLevel: i === 1 ? 3 : undefined,
        isOnline: true // Seat users are online
      } : null,
      isMuted: i === 5,
      isLocked: false, // Default unlocked
      volume: i === 1 ? 50 : 0
    });
  }
  return seats;
};

// --- GIFT DATA ---
interface GiftItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Privilege' | 'Supercar' | 'Fantasy' | 'Cosmic' | 'Godly';
  isEffect?: boolean;
  isBroadcast?: boolean;
}

const GIFT_CATEGORIES = ['Privilege', 'Supercar', 'Fantasy', 'Cosmic', 'Godly'];

// Generating 50 Unique High-Value Gifts (10k - 10m)
const GIFT_DATA: GiftItem[] = [
    // Privilege (10k - 90k)
    { id: 'p1', name: 'Gold Bar Stack', price: 10000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/2331/2331718.png' },
    { id: 'p2', name: 'Diamond Ring', price: 15000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/6526/6526118.png' },
    { id: 'p3', name: 'Royal Crown', price: 20000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/2550/2550359.png' },
    { id: 'p4', name: 'Sapphire Gem', price: 25000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/2361/2361667.png' },
    { id: 'p5', name: 'Gaming Setup', price: 30000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/4603/4603957.png' },
    { id: 'p6', name: 'Luxury Watch', price: 35000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/3062/3062820.png' },
    { id: 'p7', name: 'Designer Bag', price: 40000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/2763/2763264.png' },
    { id: 'p8', name: 'VIP Ticket', price: 50000, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/1951/1951208.png' },
    { id: 'p9', name: 'Golden Mic', price: 66666, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/3024/3024622.png', isEffect: true },
    { id: 'p10', name: 'Treasure Chest', price: 88888, category: 'Privilege', image: 'https://cdn-icons-png.flaticon.com/512/3067/3067866.png' },

    // Supercar (100k - 900k)
    { id: 's1', name: 'Sport Bike', price: 100000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/3284/3284684.png' },
    { id: 's2', name: 'Convertible', price: 150000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/3089/3089803.png' },
    { id: 's3', name: 'Formula 1', price: 200000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/5556/5556393.png' },
    { id: 's4', name: 'Luxury SUV', price: 250000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/3233/3233816.png' },
    { id: 's5', name: 'Private Jet', price: 300000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/2554/2554950.png', isEffect: true },
    { id: 's6', name: 'Helicopter', price: 400000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/2855/2855798.png' },
    { id: 's7', name: 'Cruise Ship', price: 500000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/3024/3024090.png', isBroadcast: true },
    { id: 's8', name: 'Mega Yacht', price: 666666, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/3024/3024108.png', isEffect: true },
    { id: 's9', name: 'Cyber Truck', price: 777777, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/5716/5716489.png' },
    { id: 's10', name: 'Flying Car', price: 900000, category: 'Supercar', image: 'https://cdn-icons-png.flaticon.com/512/2554/2554936.png' },

    // Fantasy (1m - 3m)
    { id: 'f1', name: 'Magic Castle', price: 1000000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/2329/2329381.png', isBroadcast: true },
    { id: 'f2', name: 'Unicorn', price: 1200000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/3468/3468087.png', isEffect: true },
    { id: 'f3', name: 'Phoenix', price: 1500000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/2397/2397334.png', isEffect: true },
    { id: 'f4', name: 'Mermaid Cove', price: 1600000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/3095/3095641.png' },
    { id: 'f5', name: 'Dragon Egg', price: 1800000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/3936/3936993.png' },
    { id: 'f6', name: 'Sky Island', price: 2000000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/2952/2952955.png', isBroadcast: true },
    { id: 'f7', name: 'Crystal Cave', price: 2200000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/7586/7586676.png' },
    { id: 'f8', name: 'Ancient Golem', price: 2500000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/2043/2043743.png' },
    { id: 'f9', name: 'Elven Bow', price: 2800000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/3062/3062970.png' },
    { id: 'f10', name: 'Wizard Tower', price: 3000000, category: 'Fantasy', image: 'https://cdn-icons-png.flaticon.com/512/3024/3024248.png' },

    // Cosmic (3m - 7m)
    { id: 'c1', name: 'Space Rocket', price: 3500000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/3212/3212620.png', isEffect: true },
    { id: 'c2', name: 'Mars Base', price: 4000000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/3024/3024222.png', isBroadcast: true },
    { id: 'c3', name: 'Saturn Ring', price: 4500000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/3212/3212567.png' },
    { id: 'c4', name: 'Nebula Cloud', price: 5000000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/4335/4335520.png', isEffect: true },
    { id: 'c5', name: 'Black Hole', price: 5555555, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/3135/3135755.png', isBroadcast: true },
    { id: 'c6', name: 'Alien UFO', price: 6000000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/2312/2312290.png' },
    { id: 'c7', name: 'Supernova', price: 6500000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/3214/3214436.png', isEffect: true },
    { id: 'c8', name: 'Time Machine', price: 6800000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/2983/2983637.png' },
    { id: 'c9', name: 'Moon Rover', price: 7000000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/2554/2554978.png' },
    { id: 'c10', name: 'Solar System', price: 7200000, category: 'Cosmic', image: 'https://cdn-icons-png.flaticon.com/512/3069/3069172.png', isBroadcast: true },

    // Godly (7m - 10m)
    { id: 'g1', name: 'Zeus Lightning', price: 7500000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/1067/1067784.png', isEffect: true },
    { id: 'g2', name: 'Poseidon Trident', price: 8000000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/3135/3135805.png' },
    { id: 'g3', name: 'Angel Wings', price: 8500000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/2854/2854898.png', isEffect: true },
    { id: 'g4', name: 'Demon Aura', price: 8888888, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/1236/1236413.png', isEffect: true },
    { id: 'g5', name: 'Golden Dragon', price: 9000000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/4207/4207253.png', isBroadcast: true },
    { id: 'g6', name: 'Infinity Gauntlet', price: 9200000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/3233/3233772.png' },
    { id: 'g7', name: 'Holy Grail', price: 9500000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/3062/3062947.png' },
    { id: 'g8', name: 'Yash Throne', price: 9800000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/2200/2200871.png', isBroadcast: true },
    { id: 'g9', name: 'Universe Core', price: 9999999, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/2983/2983637.png', isEffect: true },
    { id: 'g10', name: 'Yash Supreme', price: 10000000, category: 'Godly', image: 'https://cdn-icons-png.flaticon.com/512/5906/5906103.png', isBroadcast: true },
];

// --- EMOJI DATA ---
const EMOJI_DATA = [
  'https://cdn-icons-png.flaticon.com/512/742/742751.png', // Smile
  'https://cdn-icons-png.flaticon.com/512/742/742752.png', // Laugh
  'https://cdn-icons-png.flaticon.com/512/742/742920.png', // Love
  'https://cdn-icons-png.flaticon.com/512/742/742760.png', // Cool
  'https://cdn-icons-png.flaticon.com/512/742/742921.png', // Cry
  'https://cdn-icons-png.flaticon.com/512/742/742745.png', // Angry
  'https://cdn-icons-png.flaticon.com/512/742/742838.png', // Surprised
  'https://cdn-icons-png.flaticon.com/512/742/742805.png', // Wink
  'https://cdn-icons-png.flaticon.com/512/742/742777.png', // Sick
  'https://cdn-icons-png.flaticon.com/512/742/742918.png', // Party
];

// --- Floating Emoji Interface ---
interface FloatingEmoji {
    id: number;
    url: string;
    x: number;
}

// --- GIFT MODAL COMPONENT ---
const GiftModal = ({ isOpen, onClose, defaultRecipient, onSend }: { 
    isOpen: boolean; 
    onClose: () => void; 
    defaultRecipient: User | null;
    onSend: (gift: GiftItem, quantity: number, recipientId: string) => void;
}) => {
    const [selectedTab, setSelectedTab] = useState('Privilege');
    const [selectedGift, setSelectedGift] = useState<string | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [customRecipientId, setCustomRecipientId] = useState('');
    const [isEditingRecipient, setIsEditingRecipient] = useState(false);

    // Initialize recipient ID
    useEffect(() => {
        if (defaultRecipient) {
            setCustomRecipientId(defaultRecipient.id);
        } else {
            setCustomRecipientId("123456"); // Default Host ID
        }
    }, [defaultRecipient]);

    if (!isOpen) return null;

    const filteredGifts = GIFT_DATA.filter(g => g.category === selectedTab);

    const handleSend = () => {
        const gift = GIFT_DATA.find(g => g.id === selectedGift);
        if (gift && customRecipientId) {
            onSend(gift, quantity, customRecipientId);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            
            <div className="relative z-10 bg-gradient-to-b from-[#1a1a1a] to-black rounded-t-3xl border-t border-yellow-500/30 shadow-2xl overflow-hidden animate-slide-down">
                {/* Header / Recipient Bar */}
                <div className="bg-[#121212] px-4 py-3 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-xs">Send to:</span>
                        {isEditingRecipient ? (
                            <div className="flex items-center gap-2">
                                <input 
                                    type="text" 
                                    value={customRecipientId}
                                    onChange={(e) => setCustomRecipientId(e.target.value)}
                                    className="bg-black/30 border border-yellow-500/50 rounded px-2 py-1 text-white text-sm w-32 outline-none focus:ring-1 focus:ring-yellow-500"
                                    placeholder="Enter ID"
                                    autoFocus
                                />
                                <button onClick={() => setIsEditingRecipient(false)} className="bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">OK</button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 cursor-pointer hover:bg-white/5 px-2 py-1 rounded transition-colors" onClick={() => setIsEditingRecipient(true)}>
                                {defaultRecipient && defaultRecipient.id === customRecipientId ? (
                                    <img src={defaultRecipient.avatar} className="w-6 h-6 rounded-full border border-yellow-500" />
                                ) : (
                                    <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-[10px] text-white">ID</div>
                                )}
                                <span className="text-white text-sm font-bold">{customRecipientId}</span>
                                <Edit3 size={12} className="text-gray-400" />
                            </div>
                        )}
                    </div>
                    
                    <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-yellow-500/30">
                        <Coins size={14} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-yellow-400 font-bold text-xs">999.9m</span>
                        <Link to="/wallet" className="text-[10px] text-blue-400 font-bold ml-1 hover:underline">Recharge</Link>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-6 px-4 py-3 border-b border-white/5 overflow-x-auto no-scrollbar">
                    {GIFT_CATEGORIES.map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setSelectedTab(cat)}
                            className={`text-sm font-bold pb-2 border-b-2 transition-all whitespace-nowrap px-2 ${selectedTab === cat ? 'text-yellow-400 border-yellow-400' : 'text-gray-500 border-transparent hover:text-gray-300'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="h-[350px] overflow-y-auto p-4 grid grid-cols-4 gap-3 no-scrollbar content-start">
                    {filteredGifts.map(gift => (
                        <div 
                            key={gift.id}
                            onClick={() => setSelectedGift(gift.id)}
                            className={`relative flex flex-col items-center p-2 rounded-xl border transition-all cursor-pointer group ${selectedGift === gift.id ? 'bg-gradient-to-br from-yellow-900/40 to-black border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
                        >
                            {/* Special Tags */}
                            {gift.isEffect && (
                                <div className="absolute top-1 right-1 bg-purple-600 text-[6px] text-white px-1 rounded-sm z-10 font-bold uppercase tracking-wider">Effect</div>
                            )}
                            {gift.isBroadcast && (
                                <div className="absolute top-1 left-1 bg-red-600 text-[6px] text-white px-1 rounded-sm z-10 font-bold uppercase tracking-wider">Cast</div>
                            )}

                            <div className="w-14 h-14 mb-2 relative">
                                <img src={gift.image} alt={gift.name} className="w-full h-full object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-300" />
                            </div>
                            
                            <span className="text-[9px] text-gray-300 font-medium truncate w-full text-center">{gift.name}</span>
                            
                            <div className="flex items-center gap-1 mt-1 bg-black/40 px-2 py-0.5 rounded-full">
                                <Coins size={8} className="text-yellow-400 fill-yellow-400" />
                                <span className="text-[9px] text-yellow-400 font-bold">{(gift.price / 1000).toFixed(0)}k</span>
                            </div>
                            
                            {/* Premium border effect for high value gifts */}
                            {(gift.category === 'Godly' || gift.category === 'Cosmic') && (
                                <div className="absolute inset-0 rounded-xl border border-yellow-500/20 overflow-hidden pointer-events-none">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-yellow-200/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity animate-shimmer"></div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="bg-[#121212] px-4 py-3 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <select 
                                value={quantity} 
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                className="appearance-none bg-black/40 border border-gray-700 text-white text-xs font-bold px-3 py-2 rounded-lg pr-8 focus:border-yellow-500 outline-none"
                            >
                                <option value="1">x1</option>
                                <option value="10">x10</option>
                                <option value="66">x66</option>
                                <option value="99">x99</option>
                                <option value="188">x188</option>
                                <option value="520">x520</option>
                                <option value="1314">x1314</option>
                            </select>
                            <ChevronDown size={12} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                        <span className="text-xs text-gray-500">
                            Total: <span className="text-yellow-400 font-bold">{selectedGift ? (GIFT_DATA.find(g => g.id === selectedGift)?.price || 0) * quantity : 0}</span>
                        </span>
                    </div>

                    <button 
                        onClick={handleSend}
                        disabled={!selectedGift}
                        className={`flex items-center gap-2 px-8 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg ${selectedGift ? 'bg-gradient-to-r from-yellow-500 to-orange-600 text-black hover:scale-105 active:scale-95 shadow-orange-500/20' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}
                    >
                        Send <Send size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- GAMES DATA & COMPONENT ---
const GAMES_LIST = [
  { id: 'g1', title: 'Ludo Royal', image: 'https://picsum.photos/300/300?random=101', players: '2-4' },
  { id: 'g2', title: 'Teen Patti', image: 'https://picsum.photos/300/300?random=102', players: '5' },
  { id: 'g3', title: '8 Ball Pool', image: 'https://picsum.photos/300/300?random=103', players: '2' },
  { id: 'g4', title: 'Carrom 3D', image: 'https://picsum.photos/300/300?random=104', players: '2-4' },
  { id: 'g5', title: 'Chess Master', image: 'https://picsum.photos/300/300?random=105', players: '2' },
  { id: 'g6', title: 'Fruit Ninja', image: 'https://picsum.photos/300/300?random=106', players: '1' },
  { id: 'g7', title: 'Candy Smash', image: 'https://picsum.photos/300/300?random=107', players: '1' },
  { id: 'g8', title: 'Rummy Pro', image: 'https://picsum.photos/300/300?random=108', players: '2-6' },
  { id: 'g9', title: 'Snake.io', image: 'https://picsum.photos/300/300?random=109', players: 'Multi' },
  { id: 'g10', title: 'Knife Hit', image: 'https://picsum.photos/300/300?random=110', players: '1' },
  { id: 'g11', title: 'Archery King', image: 'https://picsum.photos/300/300?random=111', players: '2' },
  { id: 'g12', title: 'Tic Tac Toe', image: 'https://picsum.photos/300/300?random=112', players: '2' },
  { id: 'g13', title: 'Bubble Shooter', image: 'https://picsum.photos/300/300?random=113', players: '1' },
  { id: 'g14', title: 'Solitaire', image: 'https://picsum.photos/300/300?random=114', players: '1' },
  { id: 'g15', title: 'Dominoes', image: 'https://picsum.photos/300/300?random=115', players: '2-4' },
  { id: 'g16', title: 'Uno Classic', image: 'https://picsum.photos/300/300?random=116', players: '2-4' },
  { id: 'g17', title: 'Poker Night', image: 'https://picsum.photos/300/300?random=117', players: '5-9' },
  { id: 'g18', title: 'Temple Run', image: 'https://picsum.photos/300/300?random=118', players: '1' },
  { id: 'g19', title: 'Cricket 24', image: 'https://picsum.photos/300/300?random=119', players: '2' },
  { id: 'g20', title: 'Racing Moto', image: 'https://picsum.photos/300/300?random=120', players: '1' },
];

const GamesGrid = () => (
    <div className="p-4 animate-fade-in">
        <div className="bg-purple-900/40 backdrop-blur-md rounded-2xl p-4 border border-purple-500/20 shadow-xl">
            <div className="flex items-center gap-2 mb-4 text-purple-200">
                <div className="bg-purple-500 p-1.5 rounded-lg text-white shadow-lg shadow-purple-500/40">
                    <Gamepad2 size={18} />
                </div>
                <div>
                   <h3 className="font-bold text-sm text-white">Game Center</h3>
                   <p className="text-[10px] text-purple-300">Play with friends</p>
                </div>
                <span className="text-[10px] bg-purple-500/20 border border-purple-500/50 text-purple-200 px-2 py-0.5 rounded-full ml-auto">20 Games</span>
            </div>
            <div className="grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto no-scrollbar pb-2">
                {GAMES_LIST.map(game => (
                    <div key={game.id} className="bg-white/5 backdrop-blur-md rounded-xl overflow-hidden border border-white/10 flex flex-col items-center group cursor-pointer hover:bg-white/10 transition-all active:scale-95">
                        <div className="w-full aspect-square relative">
                            <img src={game.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt={game.title} />
                            <div className="absolute top-1 right-1 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-white backdrop-blur-sm">
                                {game.players}P
                            </div>
                        </div>
                        <div className="p-2 w-full text-center">
                            <h4 className="text-white text-[10px] font-bold truncate">{game.title}</h4>
                            <button className="mt-1.5 w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-black text-[9px] font-bold py-1 rounded-full shadow-lg shadow-orange-500/20 transition-all">
                                Play
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);


// --- CINEMA HALL COMPONENT ---
const CinemaHall = () => {
  const [url, setUrl] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'search' | 'link'>('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([
    { id: 'jfKfPfyJRdk', title: 'lofi hip hop radio - beats to relax/study to', channel: 'Lofi Girl', image: 'https://img.youtube.com/vi/jfKfPfyJRdk/mqdefault.jpg' },
    { id: '4xDzrJKXOOY', title: 'synthwave radio - beats to chill/game to', channel: 'Lofi Girl', image: 'https://img.youtube.com/vi/4xDzrJKXOOY/mqdefault.jpg' },
    { id: 'K4DyBUG242c', title: 'Cartoon - On & On (feat. Daniel Levi)', channel: 'NCS', image: 'https://img.youtube.com/vi/K4DyBUG242c/mqdefault.jpg' },
    { id: 't5G67uNf0K4', title: 'The World in 4K HDR', channel: 'Scenic Relaxation', image: 'https://img.youtube.com/vi/t5G67uNf0K4/mqdefault.jpg' },
    { id: 'LXb3EKWsInQ', title: 'COSTA RICA IN 4K 60fps HDR', channel: 'Jacob + Katie Schwarz', image: 'https://img.youtube.com/vi/LXb3EKWsInQ/mqdefault.jpg' },
    { id: '5qap5aO4i9A', title: 'lofi hip hop radio - beats to sleep/chill to', channel: 'Lofi Girl', image: 'https://img.youtube.com/vi/5qap5aO4i9A/mqdefault.jpg' },
  ]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Find 8 YouTube videos for "${searchQuery}".`,
            config: { tools: [{ googleSearch: {} }] }
        });

        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const newVideos: any[] = [];
        const seenIds = new Set();

        chunks.forEach((chunk: any) => {
            if (chunk.web?.uri) {
                const id = getYoutubeId(chunk.web.uri);
                if (id && !seenIds.has(id)) {
                    seenIds.add(id);
                    newVideos.push({
                        id,
                        title: chunk.web.title || searchQuery,
                        channel: 'YouTube Result', // Grounding chunk doesn't consistently give channel name
                        image: `https://img.youtube.com/vi/${id}/mqdefault.jpg`
                    });
                }
            }
        });

        if (newVideos.length > 0) {
            setSearchResults(newVideos);
        }
    } catch (error) {
        console.error("Search error:", error);
    } finally {
        setIsSearching(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
          handleSearch();
      }
  };

  const handlePlayUrl = () => {
    const id = getYoutubeId(url);
    if (id) {
        setVideoId(id);
    } else {
        if(url.trim() === '') return;
        alert("Please enter a valid YouTube URL");
    }
  };

  return (
    <div className="relative w-full mb-6 group animate-fade-in">
       {/* Cinematic Glow Background */}
       <div className="absolute -inset-1 bg-red-900/40 blur-xl rounded-[2rem]"></div>
       
       <div className="relative bg-[#0a0a0a] rounded-b-[2.5rem] overflow-hidden shadow-2xl border-x-4 border-b-4 border-red-900/30">
          
          {/* Top Marquee/Header */}
          <div className="bg-gradient-to-r from-red-950 via-black to-red-950 p-2 flex justify-center items-center relative z-20 border-b border-white/5">
             <div className="flex items-center gap-2 text-red-500 animate-pulse">
                <Film size={14} />
                <span className="text-[10px] font-black tracking-[0.2em] uppercase text-shadow-red">Cinema Hall Live</span>
                <Film size={14} />
             </div>
          </div>

          {/* Curtains Effect */}
          <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-red-950 via-red-900/50 to-transparent z-20 pointer-events-none"></div>
          <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-red-950 via-red-900/50 to-transparent z-20 pointer-events-none"></div>

          {/* Main Screen Area */}
          <div className="aspect-video relative bg-black flex flex-col">
             
             {videoId ? (
                 <>
                    <iframe 
                        className="w-full h-full relative z-10"
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0&origin=${window.location.origin}`} 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                    ></iframe>
                     <button 
                        onClick={() => { setVideoId(null); setUrl(''); }}
                        className="absolute top-4 right-14 z-40 bg-black/50 hover:bg-red-600 text-white/70 hover:text-white p-2 rounded-full backdrop-blur-md transition-all border border-white/10"
                        title="Stop Playback"
                     >
                        <X size={16} />
                     </button>
                 </>
             ) : (
                <div className="flex-1 relative z-30 w-full p-4 flex flex-col">
                    {/* Placeholder Background */}
                    <img src="https://picsum.photos/800/450?random=movie" className="w-full h-full object-cover opacity-20 absolute inset-0 z-0" alt="movie screen" />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0"></div>

                    {/* UI Content */}
                    <div className="relative z-10 flex-1 flex flex-col items-center max-w-lg mx-auto w-full">
                        <div className="flex items-center gap-2 bg-white/10 p-1 rounded-xl mb-4 w-full max-w-xs">
                             <button 
                                onClick={() => setActiveTab('search')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'search' ? 'bg-red-600 text-white shadow-lg' : 'text-white/50 hover:bg-white/5'}`}
                             >
                                <Search size={14} /> Search
                             </button>
                             <button 
                                onClick={() => setActiveTab('link')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'link' ? 'bg-red-600 text-white shadow-lg' : 'text-white/50 hover:bg-white/5'}`}
                             >
                                <Link2 size={14} /> Paste Link
                             </button>
                        </div>

                        {activeTab === 'link' && (
                             <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md animate-fade-in mt-4">
                                <div className="flex flex-col items-center mb-4">
                                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mb-2 shadow-lg shadow-red-600/40">
                                        <Youtube size={24} className="text-white fill-white" />
                                    </div>
                                    <h3 className="text-white font-bold text-lg">YouTube Player</h3>
                                    <p className="text-gray-400 text-xs">Paste a link to watch together</p>
                                </div>
                                <div className="flex gap-2">
                                    <input 
                                        type="text" 
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
                                        placeholder="https://youtu.be/..."
                                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs outline-none focus:border-red-500 focus:bg-white/10 transition-all placeholder-gray-600"
                                    />
                                    <button 
                                        onClick={handlePlayUrl}
                                        className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-red-900/50 active:scale-95 transition-all"
                                    >
                                        Play
                                    </button>
                                </div>
                             </div>
                        )}

                        {activeTab === 'search' && (
                            <div className="w-full h-full flex flex-col animate-fade-in">
                                <div className="relative mb-4">
                                    <input 
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Search YouTube..."
                                        className="w-full bg-white/10 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-white text-xs outline-none focus:border-red-500 focus:bg-white/15 transition-all placeholder-gray-500"
                                    />
                                    <Search 
                                        size={14} 
                                        className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" 
                                    />
                                    {isSearching && (
                                        <Loader2 
                                            size={14} 
                                            className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-red-500 animate-spin" 
                                        />
                                    )}
                                </div>

                                <div className="flex-1 overflow-y-auto pr-1 no-scrollbar grid grid-cols-2 gap-2 h-40 content-start">
                                    {searchResults.map((video) => (
                                        <div 
                                            key={video.id}
                                            onClick={() => setVideoId(video.id)}
                                            className="group relative rounded-lg overflow-hidden cursor-pointer border border-white/5 hover:border-red-500/50 transition-all bg-black/40"
                                        >
                                            <div className="aspect-video w-full relative">
                                                <img src={video.image} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                                                    <PlayCircle size={24} className="text-white fill-red-600/80" />
                                                </div>
                                            </div>
                                            <div className="p-2">
                                                <p className="text-white text-[10px] font-bold line-clamp-1 group-hover:text-red-400 transition-colors">{video.title}</p>
                                                <p className="text-gray-500 text-[9px] truncate">{video.channel}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {searchResults.length === 0 && !isSearching && (
                                        <div className="col-span-2 text-center text-gray-500 text-xs py-8">
                                            No videos found. Try a different search.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                    </div>
                </div>
             )}

          </div>

          {/* Ambient Light Reflection on 'Stage' */}
          <div className="h-12 bg-gradient-to-b from-red-900/20 to-transparent w-full"></div>
       </div>
    </div>
  )
};

// --- SEAT CONTROL MODAL (FOR HOST ON EMPTY SEAT) ---
const SeatControlModal = ({ seat, onClose, onInvite, onLock, onCloseSeat }: { 
    seat: MicSeat | null, 
    onClose: () => void, 
    onInvite: () => void, 
    onLock: () => void,
    onCloseSeat: () => void
}) => {
    if (!seat) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[#1a1a1a] w-full max-w-sm rounded-t-3xl sm:rounded-3xl p-6 animate-slide-up border-t border-white/10" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-white">Seat {seat.index + 1} Management</h3>
                    <div className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-[10px] text-yellow-500 font-bold uppercase tracking-wider">
                        Host Controls
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                    <button onClick={onInvite} className="flex flex-col items-center gap-3 p-4 bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-500/30 rounded-2xl hover:bg-blue-800/30 transition-all active:scale-95 group">
                        <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                             <UserPlus size={24} className="text-blue-400" />
                        </div>
                        <span className="text-sm font-bold text-blue-100">Invite User</span>
                    </button>
                    
                    <button onClick={onLock} className={`flex flex-col items-center gap-3 p-4 border rounded-2xl transition-all active:scale-95 group ${seat.isLocked ? 'bg-red-900/40 border-red-500/30 hover:bg-red-800/30' : 'bg-gray-800/40 border-white/10 hover:bg-gray-800/60'}`}>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${seat.isLocked ? 'bg-red-500/20' : 'bg-gray-700/50'}`}>
                            {seat.isLocked ? <Unlock size={24} className="text-red-400" /> : <Lock size={24} className="text-gray-400" />}
                        </div>
                        <span className={`text-sm font-bold ${seat.isLocked ? 'text-red-100' : 'text-gray-300'}`}>{seat.isLocked ? 'Unlock Seat' : 'Lock Seat'}</span>
                    </button>
                    
                    <button onClick={onCloseSeat} className="flex flex-col items-center gap-3 p-4 bg-gray-800/40 border border-white/10 rounded-2xl hover:bg-gray-800/60 transition-all active:scale-95 group col-span-2">
                         <div className="w-12 h-12 rounded-full bg-gray-700/50 flex items-center justify-center group-hover:bg-gray-700/80 transition-colors">
                             <XCircle size={24} className="text-gray-400" />
                         </div>
                         <span className="text-sm font-bold text-gray-300">Close Seat</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

// --- ADMIN PANEL COMPONENT ---
const AdminPanel = ({ 
    isOpen, 
    onClose, 
    roomTitle, 
    onUpdateTitle, 
    isLocked, 
    onToggleLock, 
    onMuteAll,
    seats,
    onKickUser,
    onMuteUser,
    announcement,
    setAnnouncement,
    onUserClick
}: {
    isOpen: boolean;
    onClose: () => void;
    roomTitle: string;
    onUpdateTitle: (title: string) => void;
    isLocked: boolean;
    onToggleLock: () => void;
    onMuteAll: () => void;
    seats: MicSeat[];
    onKickUser: (seatIndex: number) => void;
    onMuteUser: (seatIndex: number) => void;
    announcement: string;
    setAnnouncement: (text: string) => void;
    onUserClick?: (user: User) => void;
}) => {
    const [activeTab, setActiveTab] = useState('general');
    const [titleInput, setTitleInput] = useState(roomTitle);
    const [announcementInput, setAnnouncementInput] = useState(announcement);
    const [bgId, setBgId] = useState(1);

    // Save logic
    useEffect(() => {
        if(isOpen) {
             setTitleInput(roomTitle);
             setAnnouncementInput(announcement);
        }
    }, [isOpen, roomTitle, announcement]);

    const handleSaveGeneral = () => {
        onUpdateTitle(titleInput);
        setAnnouncement(announcementInput);
    };
    
    // Calculate Seated Users for Management List
    const seatedUsers = seats.filter(s => s.user);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative z-10 w-full max-w-md bg-[#121212] rounded-t-3xl border-t border-yellow-500/20 shadow-2xl animate-slide-up pb-safe flex flex-col max-h-[85vh]">
                
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Settings size={20} className="text-yellow-500" />
                        Room Settings
                    </h2>
                    <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10">
                        <X size={16} className="text-gray-400" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex px-6 pt-4 border-b border-white/5 gap-6">
                    {[
                        { id: 'general', label: 'General', icon: Settings },
                        { id: 'users', label: 'Users', icon: Shield },
                        { id: 'theme', label: 'Theme', icon: ImageIcon }
                    ].map(tab => (
                        <button 
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${activeTab === tab.id ? 'text-yellow-500 border-yellow-500' : 'text-gray-500 border-transparent hover:text-gray-300'}`}
                        >
                            <tab.icon size={16} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="p-6 space-y-6 overflow-y-auto no-scrollbar">
                    
                    {/* GENERAL TAB */}
                    {activeTab === 'general' && (
                        <div className="space-y-6 animate-fade-in">
                            {/* Room Title */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Room Title</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="text" 
                                        value={titleInput}
                                        onChange={(e) => setTitleInput(e.target.value)}
                                        className="flex-1 bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-yellow-500"
                                        placeholder="Enter room title..."
                                    />
                                </div>
                            </div>
                            
                            {/* Announcement */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block flex items-center gap-2">
                                     <Megaphone size={12} className="text-yellow-500"/> Announcement (Marquee)
                                </label>
                                <textarea 
                                    value={announcementInput}
                                    onChange={(e) => setAnnouncementInput(e.target.value)}
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-yellow-500 h-24 resize-none"
                                    placeholder="Enter a message to scroll at the top of the room..."
                                />
                            </div>

                             {/* Room Tags */}
                             <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block flex items-center gap-2">
                                     <Tag size={12} className="text-blue-500"/> Room Tags
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {['Chat', 'Music', 'Dating', 'Gaming', 'Chill', 'Debate'].map(tag => (
                                        <button key={tag} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-white/10 hover:border-white/20 active:bg-yellow-500/20 active:text-yellow-500 active:border-yellow-500/50 transition-all">
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                             </div>

                            {/* Actions */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Global Actions</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button 
                                        onClick={onToggleLock}
                                        className={`flex items-center justify-center gap-2 p-4 rounded-xl font-bold text-sm transition-all border ${isLocked ? 'bg-red-500/10 border-red-500 text-red-500' : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'}`}
                                    >
                                        {isLocked ? <Lock size={18} /> : <Unlock size={18} />}
                                        {isLocked ? 'Unlock Room' : 'Lock Room'}
                                    </button>
                                    <button 
                                        onClick={onMuteAll}
                                        className="flex items-center justify-center gap-2 p-4 rounded-xl font-bold text-sm bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
                                    >
                                        <VolumeX size={18} />
                                        Mute All
                                    </button>
                                </div>
                            </div>
                            
                            <button onClick={handleSaveGeneral} className="w-full bg-yellow-500 text-black font-bold py-3 rounded-xl hover:bg-yellow-400 active:scale-95 transition-all">
                                Save Changes
                            </button>
                        </div>
                    )}
                    
                    {/* USERS TAB */}
                    {activeTab === 'users' && (
                        <div className="space-y-4 animate-fade-in">
                            <div className="flex items-center justify-between">
                                 <h3 className="text-sm font-bold text-white">Seated Users ({seatedUsers.length})</h3>
                                 <span className="text-xs text-gray-500">Manage participants</span>
                            </div>
                            
                            <div className="space-y-2">
                                {seatedUsers.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500 text-xs">No users on seats.</div>
                                ) : (
                                    seatedUsers.map((seat) => (
                                        <div key={seat.index} className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5">
                                             <div 
                                                className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-1 rounded-lg transition-colors flex-1"
                                                onClick={() => seat.user && onUserClick && onUserClick(seat.user)}
                                             >
                                                 <div className="relative">
                                                     <img src={seat.user?.avatar} className="w-10 h-10 rounded-full object-cover" />
                                                     <div className="absolute -bottom-1 -right-1 bg-gray-800 text-[9px] text-white px-1 rounded border border-gray-600">
                                                         {seat.index + 1}
                                                     </div>
                                                 </div>
                                                 <div>
                                                     <h4 className="text-sm font-bold text-white">{seat.user?.name}</h4>
                                                     <p className="text-[10px] text-gray-500">ID: {seat.user?.id}</p>
                                                 </div>
                                             </div>
                                             
                                             <div className="flex items-center gap-2">
                                                 <button 
                                                    onClick={() => onMuteUser(seat.index)}
                                                    className={`p-2 rounded-lg transition-colors ${seat.isMuted ? 'bg-red-500/20 text-red-500' : 'bg-gray-700 text-gray-400 hover:text-white'}`}
                                                    title={seat.isMuted ? "Unmute" : "Mute"}
                                                 >
                                                     {seat.isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                                                 </button>
                                                 <button 
                                                    onClick={() => onKickUser(seat.index)}
                                                    className="p-2 bg-gray-700 text-gray-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                                                    title="Kick"
                                                 >
                                                     <UserMinus size={16} />
                                                 </button>
                                             </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* THEME TAB */}
                    {activeTab === 'theme' && (
                        <div className="space-y-6 animate-fade-in">
                             <div>
                                 <label className="text-xs font-bold text-gray-500 uppercase mb-4 block">Select Background</label>
                                 <div className="grid grid-cols-3 gap-3">
                                     {[1,2,3,4,5,6].map(id => (
                                         <div 
                                            key={id} 
                                            onClick={() => setBgId(id)}
                                            className={`aspect-[3/4] rounded-lg border-2 overflow-hidden relative cursor-pointer transition-all ${bgId === id ? 'border-yellow-500 shadow-lg shadow-yellow-500/20 scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                        >
                                             <img src={`https://picsum.photos/200/300?random=${id+50}`} className="w-full h-full object-cover" />
                                             {bgId === id && (
                                                 <div className="absolute inset-0 bg-yellow-500/20 flex items-center justify-center">
                                                     <div className="bg-yellow-500 rounded-full p-1"><Check size={12} className="text-black"/></div>
                                                 </div>
                                             )}
                                         </div>
                                     ))}
                                 </div>
                            </div>
                            <button className="w-full bg-white/5 border border-white/10 text-gray-300 font-bold py-3 rounded-xl hover:bg-white/10 transition-all text-xs uppercase tracking-wider">
                                Upload Custom Wallpaper (SVIP)
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- INVITE MODAL ---
const InviteModal = ({ isOpen, onClose, onInvite }: { isOpen: boolean, onClose: () => void, onInvite: (user: User) => void }) => {
    // Generate fresh users with unique IDs each time the modal opens
    const [mockUsers, setMockUsers] = useState<User[]>([]);

    useEffect(() => {
        if (isOpen) {
            const generateRandomUsers = () => {
                const names = ['Alina', 'Rahul', 'Simran', 'John Doe', 'Priya', 'Sara', 'Kabir', 'Zoya'];
                return Array.from({ length: 5 }).map((_, i) => {
                    // Generate random 6 digit ID
                    const randomId = Math.floor(100000 + Math.random() * 900000).toString();
                    return {
                        id: randomId,
                        name: names[i % names.length] || `User ${i}`,
                        avatar: `https://picsum.photos/100/100?random=${300 + i + Date.now()}`,
                        level: Math.floor(Math.random() * 60) + 1,
                        isOnline: Math.random() > 0.3 // Random online status
                    };
                });
            };
            setMockUsers(generateRandomUsers());
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
             <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden relative shadow-2xl animate-fade-in" onClick={e => e.stopPropagation()}>
                 <div className="bg-gray-50 p-4 border-b border-gray-100 flex items-center justify-between">
                     <h3 className="font-bold text-lg">Invite to Seat</h3>
                     <button onClick={onClose}><X size={20} className="text-gray-400" /></button>
                 </div>
                 <div className="p-4">
                     <div className="relative mb-4">
                         <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                         <input type="text" placeholder="Search friends..." className="w-full bg-gray-100 rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none" />
                     </div>
                     <div className="max-h-64 overflow-y-auto space-y-2">
                         {mockUsers.map(user => (
                             <div key={user.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                                 <div className="flex items-center gap-3">
                                     <div className="relative">
                                         <img src={user.avatar} className="w-10 h-10 rounded-full object-cover" />
                                         <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-2 border-white rounded-full ${user.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                     </div>
                                     <div>
                                         <h4 className="font-bold text-sm">{user.name}</h4>
                                         <p className="text-xs text-gray-400">Lv.{user.level} • ID: {user.id}</p>
                                     </div>
                                 </div>
                                 <button 
                                    onClick={() => onInvite(user)}
                                    className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-blue-600"
                                >
                                     Invite
                                 </button>
                             </div>
                         ))}
                     </div>
                 </div>
             </div>
        </div>
    );
};

// New User Profile Card Modal Component
const UserProfileModal = ({ 
    user, 
    onClose, 
    onGift,
    isHost,
    onKick,
    onMute,
    isMuted
}: { 
    user: User, 
    onClose: () => void, 
    onGift: (user: User) => void,
    isHost?: boolean,
    onKick?: () => void,
    onMute?: () => void,
    isMuted?: boolean
}) => {
  const { copyToClipboard } = useToast();
  const [localVolume, setLocalVolume] = useState(100);

  if (!user) return null;
  const isHighLevel = (user.level || 0) >= 90;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in p-4" onClick={onClose}>
      <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden relative shadow-2xl scale-100 transition-all" onClick={e => e.stopPropagation()}>
         <div className="h-28 bg-gradient-to-br from-yellow-300 via-orange-400 to-yellow-600 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-20">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-200 rounded-full blur-2xl"></div>
             </div>
             <div className="absolute top-3 right-3 text-white/40">
                 <Crown size={80} strokeWidth={1} className="rotate-12" />
             </div>
         </div>

         <div className="px-6 relative z-10 -mt-14 flex flex-col items-center pb-6">
             <div className={`relative ${isHighLevel ? 'mt-4 mb-2' : ''}`}>
                 {isHighLevel ? (
                    <Avatar3DFrame className="w-28 h-28">
                       <div className="w-24 h-24 rounded-full border-[4px] border-white shadow-xl overflow-hidden bg-gray-200 relative">
                           <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                           {user.isOnline && <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-white rounded-full z-30"></div>}
                       </div>
                    </Avatar3DFrame>
                 ) : (
                    <div className="w-28 h-28 rounded-full border-[4px] border-white shadow-xl overflow-hidden bg-gray-200 relative">
                        <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                        {user.isOnline && <div className="absolute bottom-3 right-3 w-5 h-5 bg-green-500 border-4 border-white rounded-full z-30"></div>}
                    </div>
                 )}
                 <div className="absolute bottom-0 right-0 transform translate-x-2 translate-y-2 z-20">
                     <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-1.5 rounded-full border-2 border-white shadow-md">
                        <Medal size={20} fill="gold" className="text-yellow-400" />
                     </div>
                 </div>
             </div>

             <div className="mt-3 text-center w-full">
                <div className="flex flex-col items-center justify-center mb-1">
                   {user.nameplate ? (
                       <div className={`mb-2 px-6 py-1.5 rounded-full flex items-center justify-center ${user.nameplate.css}`}>
                          <h2 className={`text-xl ${user.nameplate.text}`}>{user.name}</h2>
                       </div>
                   ) : (
                       <h2 className="text-2xl font-black text-gray-800 mb-2">{user.name}</h2>
                   )}
                   <div className="flex items-center gap-2">
                       <PremiumLevelBadge level={user.level || 1} size="md" />
                       <IdLevelBadge id={user.id} />
                       {user.vipLevel && (
                           <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-black italic border border-blue-400 shadow-sm flex items-center gap-1">
                               <Crown size={10} fill="currentColor" />
                               VIP {user.vipLevel}
                           </div>
                       )}
                   </div>
                   
                   {/* Medals Row */}
                   <div className="flex gap-2 mt-3 justify-center">
                        <div className="w-8 h-8 rounded-full bg-yellow-100 border border-yellow-300 flex items-center justify-center text-yellow-600 shadow-sm" title="Wealth Medal">
                            <Gem size={16} />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-600 shadow-sm" title="Charisma Medal">
                            <Star size={16} />
                        </div>
                        {user.vipLevel && (
                            <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-300 flex items-center justify-center text-blue-600 shadow-sm" title="VIP Medal">
                                <Crown size={16} />
                            </div>
                        )}
                   </div>
                </div>
                
                <div className="flex justify-center mt-2">
                   <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-yellow-300 shadow-sm">
                      <Coins size={14} className="fill-yellow-600 text-yellow-600" /> 
                      1,000,000
                   </div>
                </div>

                <p className="text-gray-500 text-sm mt-2">Hello world! Connect with me.</p>
             </div>
             
             <div className="mt-4 w-full">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-1 border border-yellow-200/50 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 bg-yellow-400 text-[9px] font-black px-2 py-0.5 rounded-bl-lg text-yellow-900 z-10">
                        OFFICIAL
                    </div>
                    <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm relative z-0">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                              <Crown size={10} className="text-yellow-500" fill="currentColor"/> 
                              Mr Yash Certified
                           </span>
                           <div className="flex items-center gap-2">
                              <span className="font-mono font-black text-xl text-gray-800 tracking-wide">ID: {user.id}</span>
                              <button 
                                onClick={() => copyToClipboard(user.id, "User ID")}
                                className="active:scale-95 transition-transform p-1 hover:bg-gray-100 rounded-full"
                              >
                                <Copy size={14} className="text-gray-300 cursor-pointer hover:text-yellow-500 transition-colors" />
                              </button>
                           </div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-100 to-yellow-300 flex items-center justify-center shadow-inner border border-yellow-200">
                           <span className="font-black text-yellow-700 text-xs italic">Yash</span>
                        </div>
                    </div>
                </div>
             </div>

             <div className="flex justify-between w-full px-4 mt-6">
                 <div className="text-center">
                     <div className="font-bold text-lg text-gray-800">1.2k</div>
                     <div className="text-xs text-gray-400 font-medium uppercase">Following</div>
                 </div>
                 <div className="w-[1px] bg-gray-100 h-8 self-center"></div>
                 <div className="text-center">
                     <div className="font-bold text-lg text-gray-800">8.5k</div>
                     <div className="text-xs text-gray-400 font-medium uppercase">Fans</div>
                 </div>
                 <div className="w-[1px] bg-gray-100 h-8 self-center"></div>
                 <div className="text-center">
                     <div className="font-bold text-lg text-gray-800">54k</div>
                     <div className="text-xs text-gray-400 font-medium uppercase">Sent</div>
                 </div>
             </div>
             
             {/* Volume Control */}
             <div className="w-full px-4 mt-6">
                 <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 flex items-center gap-3">
                     <button onClick={() => setLocalVolume(prev => prev === 0 ? 100 : 0)} className="active:scale-95 transition-transform">
                         {localVolume === 0 ? <VolumeX size={20} className="text-gray-400" /> : <Volume2 size={20} className="text-blue-500" />}
                     </button>
                     <div className="flex-1">
                         <div className="flex justify-between items-center mb-1">
                             <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Voice Volume</span>
                             <span className={`text-[10px] font-bold ${localVolume > 100 ? 'text-red-500' : 'text-blue-500'}`}>{localVolume}%</span>
                         </div>
                         <input 
                            type="range" 
                            min="0" 
                            max="200" 
                            step="10"
                            value={localVolume} 
                            onChange={(e) => setLocalVolume(Number(e.target.value))}
                            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                         />
                     </div>
                 </div>
             </div>

             <div className="flex gap-3 w-full mt-4 px-4">
                 <button 
                    onClick={() => { onClose(); onGift(user); }}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-3 rounded-2xl text-sm shadow-lg shadow-pink-200 transition-transform active:scale-95 flex items-center justify-center gap-2"
                 >
                     <Gift size={18} /> Send Gift
                 </button>
                 <button className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-2xl text-sm shadow-lg shadow-yellow-200 transition-transform active:scale-95 flex items-center justify-center gap-2">
                     <UserPlus size={18} /> Follow
                 </button>
                 <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 rounded-2xl text-sm transition-transform active:scale-95 flex items-center justify-center gap-2">
                     <MessageSquare size={18} /> Chat
                 </button>
             </div>

             {/* Admin Controls (Only visible if Host) */}
             {isHost && (
                 <div className="w-full mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2">
                    <button 
                        onClick={onKick}
                        className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-red-50 text-gray-600 hover:text-red-500 transition-colors"
                    >
                        <UserMinus size={20} />
                        <span className="text-[10px] font-bold">Kick Out</span>
                    </button>
                    <button 
                        onClick={onMute}
                        className={`flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-orange-50 transition-colors ${isMuted ? 'text-red-500 bg-red-50' : 'text-gray-600 hover:text-orange-500'}`}
                    >
                        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                        <span className="text-[10px] font-bold">{isMuted ? 'Unmute' : 'Mute Mic'}</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-black transition-colors">
                        <XCircle size={20} />
                        <span className="text-[10px] font-bold">Ban</span>
                    </button>
                 </div>
             )}
         </div>
      </div>
    </div>
  )
}

// Viewer List Modal Component
const ViewerListModal = ({ isOpen, onClose, onItemClick }: any) => {
   if (!isOpen) return null;
   const viewers = Array.from({length: 10}).map((_, i) => ({
       id: `v_${i}`,
       name: `Viewer ${i+1}`,
       avatar: `https://picsum.photos/100/100?random=${500+i}`,
       level: Math.floor(Math.random() * 50) + 1,
       vipLevel: Math.random() > 0.8 ? Math.floor(Math.random() * 3) + 1 : undefined,
       isOnline: true // All viewers in list are online
   }));

   return (
       <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
           <div className="bg-white w-full max-w-sm h-[70vh] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden animate-slide-up" onClick={e => e.stopPropagation()}>
               <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                   <h3 className="font-bold text-lg">Online Users (160k)</h3>
                   <button onClick={onClose}><X size={20} className="text-gray-400"/></button>
               </div>
               <div className="flex-1 overflow-y-auto p-4 space-y-4">
                   {viewers.map(v => (
                       <div key={v.id} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors" onClick={() => onItemClick(v)}>
                           <div className="flex items-center gap-3">
                               <div className="relative">
                                   <img src={v.avatar} className="w-10 h-10 rounded-full" />
                                   {v.isOnline && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>}
                               </div>
                               <div>
                                   <div className="flex items-center gap-2">
                                       <span className="font-bold text-sm">{v.name}</span>
                                       {v.vipLevel && (
                                            <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-[9px] px-1.5 py-0.5 rounded font-black italic shadow-sm flex items-center gap-0.5">
                                                <Crown size={8} fill="currentColor" /> VIP {v.vipLevel}
                                            </span>
                                        )}
                                   </div>
                                   <div className="flex items-center gap-1 mt-1">
                                      <PremiumLevelBadge level={v.level} size="sm" />
                                   </div>
                               </div>
                           </div>
                       </div>
                   ))}
               </div>
           </div>
       </div>
   )
}


export default function RoomPage() {
  const { id } = useParams();
  const { showToast } = useToast();
  const [mode, setMode] = useState<'normal' | 'pk' | 'cinema' | 'games'>('normal');
  const [seats, setSeats] = useState<MicSeat[]>(generateSeats());
  const [selectedSeat, setSelectedSeat] = useState<MicSeat | null>(null); // Track clicked seat
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [giftRecipient, setGiftRecipient] = useState<User | null>(null);
  const [messages, setMessages] = useState<{user: string, text: string}[]>([
    { user: 'System', text: 'Welcome to the room! Please follow community guidelines.' },
    { user: 'Sarah', text: 'Hello everyone! 👋' },
    { user: 'Mike', text: 'Nice song playing!' },
  ]);
  const [chatText, setChatText] = useState('');
  
  // New States for "Me" user and interactions
  const [currentUser, setCurrentUser] = useState<User>({
      id: "me_01",
      name: "Me",
      avatar: "https://picsum.photos/100/100?random=me",
      level: 15,
      isOnline: true // Current user is online
  });
  
  // Emoji GIF System
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([]);

  // Admin & Invite States
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [activeSeatMenu, setActiveSeatMenu] = useState<MicSeat | null>(null);
  
  // Viewer List State
  const [isViewerListOpen, setIsViewerListOpen] = useState(false);

  // PK Battle State
  const [pkScores, setPkScores] = useState({ blue: 0, red: 0 });
  const [pkTime, setPkTime] = useState(0); // in seconds
  const [pkStatus, setPkStatus] = useState<'idle' | 'active' | 'punish'>('idle');

  // Room Meta
  const [roomTitle, setRoomTitle] = useState("Lasa's Room");
  const [isRoomLocked, setIsRoomLocked] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [inviteSeatIndex, setInviteSeatIndex] = useState<number | null>(null);
  const [activeProfileUser, setActiveProfileUser] = useState<User | null>(null); // For displaying profile

  // Host Logic (Simulated: The local user is treated as host "Mr Yash")
  const isHost = true; 

  // Simulate incoming gifts/messages and PK Score updates from other users
  useEffect(() => {
    const interval = setInterval(() => {
       if (Math.random() > 0.6) {
           const randomId = Math.floor(Math.random() * 1000);
           const senderName = `User${randomId}`;
           const giftNames = ['Rose', 'Love', 'Rocket', 'Crown', 'Diamond'];
           const randomGift = giftNames[Math.floor(Math.random() * giftNames.length)];
           
           const newMsg = { user: senderName, text: `Sent ${randomGift} 🎁` };
           setMessages(prev => [...prev.slice(-4), newMsg]);

           // Update PK Scores if in Battle
           if (mode === 'pk' && pkStatus === 'active') {
               // Simulate gift sent to a random team
               const isBlueTeam = Math.random() > 0.5;
               const points = Math.floor(Math.random() * 1000) + 100;
               
               setPkScores(prev => ({
                   blue: isBlueTeam ? prev.blue + points : prev.blue,
                   red: !isBlueTeam ? prev.red + points : prev.red
               }));
           }
       }
    }, 2000);
    return () => clearInterval(interval);
  }, [mode, pkStatus]);

  // PK Timer Logic
  useEffect(() => {
    let interval: any;
    if (mode === 'pk' && pkTime > 0) {
        setPkStatus('active');
        interval = setInterval(() => {
            setPkTime((prev) => prev - 1);
        }, 1000);
    } else if (mode === 'pk' && pkTime === 0 && pkStatus === 'active') {
        setPkStatus('punish');
        // Reset/End punishment after 10s or keep manual? Let's auto-end to idle after 10s
        setTimeout(() => setPkStatus('idle'), 10000); 
    }
    return () => clearInterval(interval);
  }, [pkTime, mode, pkStatus]);

  // Reset PK when switching modes
  useEffect(() => {
      if (mode === 'pk') {
          setPkScores({ blue: 0, red: 0 });
          setPkTime(180); // 3 minutes default
          setPkStatus('active');
          setAnnouncement("⚔️ PK Battle Started! Red vs Blue! ⚔️");
      } else {
          setPkStatus('idle');
          setAnnouncement("");
      }
  }, [mode]);


  const handleSendGift = (gift: GiftItem, quantity: number, recipientId: string) => {
     setMessages(prev => [...prev.slice(-4), { user: 'You', text: `Sent ${quantity}x ${gift.name} to ID:${recipientId}` }]);
     
     // PK Logic Update
     if (mode === 'pk') {
         // Find which seat the recipient is in to determine team
         const recipientSeat = seats.find(s => s.user?.id === recipientId);
         if (recipientSeat) {
             const points = gift.price * quantity; // Simplified points logic
             if (recipientSeat.index < 5) {
                 // Blue Team (Seats 0-4)
                 setPkScores(prev => ({ ...prev, blue: prev.blue + points }));
             } else {
                 // Red Team (Seats 5-9)
                 setPkScores(prev => ({ ...prev, red: prev.red + points }));
             }
         }
     }
  };

  const openGiftBox = (user?: User | null) => {
      setGiftRecipient(user || seats[0].user); 
      setGiftModalOpen(true);
  };

  const handleSendMessage = (e: React.FormEvent) => {
      e.preventDefault();
      if (!chatText.trim()) return;
      
      const newMsg = { user: 'Me', text: chatText };
      setMessages(prev => [...prev.slice(-4), newMsg]);
      setChatText('');
  };

  // --- EMOJI / GIF HANDLER ---
  const handleSendEmoji = (url: string) => {
      const id = Date.now();
      setFloatingEmojis(prev => [...prev, { id, url, x: 50 + (Math.random() * 20 - 10) }]);
      setShowEmojiPicker(false);
      
      // Remove after animation
      setTimeout(() => {
          setFloatingEmojis(prev => prev.filter(e => e.id !== id));
      }, 3000); // 3s animation duration
  };

  // Seat Click Handler
  const handleSeatClick = (seat: MicSeat) => {
      if (seat.user) {
          // Open Profile if user exists
          setSelectedSeat(seat);
          setActiveProfileUser(seat.user);
      } else {
          // Empty Seat Interaction
          if (seat.isLocked) {
              if (isHost) {
                  // Host can unlock
                  setActiveSeatMenu(seat);
              } else {
                  showToast("This seat is locked", "error");
              }
              return;
          }

          // If Host, open controls, else SIT
          if (isHost) {
              // Host menu options
              setActiveSeatMenu(seat); 
          } else {
              // Normal User Sitting Logic
              attemptToSit(seat);
          }
      }
  };

  const attemptToSit = (seat: MicSeat) => {
      const alreadySeated = seats.find(s => s.user?.id === currentUser.id);
      
      const newSeats = [...seats];
      
      if (alreadySeated) {
          // Switch seats
          newSeats[alreadySeated.index].user = null;
          newSeats[seat.index].user = currentUser;
          showToast("Switched seats", "success");
      } else {
          // Sit down
          newSeats[seat.index].user = currentUser;
          showToast("You took a seat", "success");
      }
      setSeats(newSeats);
  };


  // Mute Toggle Handler
  const handleToggleMute = (targetSeat: MicSeat) => {
      if (!targetSeat.user) return; // Cannot mute empty seat
      
      setSeats(prev => prev.map(s => {
          if (s.index === targetSeat.index) {
             return { ...s, isMuted: !s.isMuted };
          }
          return s;
      }));
      
      showToast(targetSeat.isMuted ? "Unmuted" : "Muted", "info");
  };

  // Seat Actions (Host)
  const handleLockSeat = () => {
    if (activeSeatMenu) {
        const newSeats = [...seats];
        newSeats[activeSeatMenu.index].isLocked = !newSeats[activeSeatMenu.index].isLocked;
        setSeats(newSeats);
        setActiveSeatMenu(null);
        showToast(newSeats[activeSeatMenu.index].isLocked ? "Seat Locked" : "Seat Unlocked", "success");
    }
  };

  const handleCloseSeat = () => {
       if (activeSeatMenu) {
        const newSeats = [...seats];
        newSeats[activeSeatMenu.index].isLocked = true; 
        setSeats(newSeats);
        setActiveSeatMenu(null);
        showToast("Seat Closed", "info");
    }
  };

  const handleInviteFromSeatMenu = () => {
      if (activeSeatMenu) {
          setInviteSeatIndex(activeSeatMenu.index);
          setIsInviteOpen(true);
          setActiveSeatMenu(null);
      }
  };

  // Admin Actions (User Profile Modal)
  const handleKickUser = () => {
      if (selectedSeat) {
          const newSeats = [...seats];
          newSeats[selectedSeat.index].user = null;
          newSeats[selectedSeat.index].isMuted = false;
          setSeats(newSeats);
          setMessages(prev => [...prev.slice(-4), { user: 'System', text: `${selectedSeat.user?.name} was kicked out.` }]);
          setActiveProfileUser(null);
          setSelectedSeat(null);
          showToast("User Kicked Out", "info");
      }
  };

  const handleMuteUser = () => {
      if (selectedSeat) {
          const newSeats = [...seats];
          newSeats[selectedSeat.index].isMuted = !newSeats[selectedSeat.index].isMuted;
          setSeats(newSeats);
          if (activeProfileUser) {
              showToast(newSeats[selectedSeat.index].isMuted ? "User Muted" : "User Unmuted", "success");
          }
      }
  };

  // Admin Actions (From Admin Panel List)
  const handleKickUserByIndex = (index: number) => {
      const newSeats = [...seats];
      if (newSeats[index].user) {
        const name = newSeats[index].user?.name;
        newSeats[index].user = null;
        newSeats[index].isMuted = false;
        setSeats(newSeats);
        setMessages(prev => [...prev.slice(-4), { user: 'System', text: `${name} was kicked out.` }]);
        showToast("User Kicked", "info");
      }
  };

  const handleMuteUserByIndex = (index: number) => {
      const newSeats = [...seats];
      newSeats[index].isMuted = !newSeats[index].isMuted;
      setSeats(newSeats);
      showToast(newSeats[index].isMuted ? "Seat Muted" : "Seat Unmuted", "success");
  };

  const handleInviteUser = (user: User) => {
      if (inviteSeatIndex !== null) {
          const newSeats = [...seats];
          newSeats[inviteSeatIndex].user = user;
          setSeats(newSeats);
          setMessages(prev => [...prev.slice(-4), { user: 'System', text: `${user.name} took a seat.` }]);
          setIsInviteOpen(false);
          setInviteSeatIndex(null);
      }
  };

  // User List / Viewer List Click
  const handleViewerClick = (user: User) => {
      setActiveProfileUser(user);
      // We don't set selectedSeat here as viewers aren't seated
      setSelectedSeat(null);
      setIsViewerListOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col">
      <div className="absolute inset-0 z-0">
         <img src="https://picsum.photos/600/1000?random=88" className="w-full h-full object-cover opacity-40 blur-sm" alt="bg" />
         <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90"></div>
         
         {/* Floating Emojis Layer */}
         <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
             {floatingEmojis.map(emoji => (
                 <div 
                    key={emoji.id}
                    className="absolute bottom-32 w-16 h-16 animate-float-up"
                    style={{ left: `${emoji.x}%` }}
                 >
                     <img src={emoji.url} className="w-full h-full object-contain drop-shadow-lg" />
                 </div>
             ))}
         </div>
      </div>

      {activeProfileUser && (
        <UserProfileModal 
            user={activeProfileUser} 
            onClose={() => setActiveProfileUser(null)} 
            onGift={(user) => openGiftBox(user)}
            isHost={isHost}
            onKick={handleKickUser}
            onMute={handleMuteUser}
            isMuted={selectedSeat ? seats[selectedSeat.index].isMuted : false}
        />
      )}

      {giftModalOpen && (
         <GiftModal 
            isOpen={giftModalOpen} 
            onClose={() => setGiftModalOpen(false)} 
            defaultRecipient={giftRecipient}
            onSend={handleSendGift}
         />
      )}

      {/* Admin Panel */}
      <AdminPanel 
         isOpen={isSettingsOpen}
         onClose={() => setIsSettingsOpen(false)}
         roomTitle={roomTitle}
         onUpdateTitle={setRoomTitle}
         isLocked={isRoomLocked}
         onToggleLock={() => setIsRoomLocked(!isRoomLocked)}
         onMuteAll={() => {
             const newSeats = seats.map(s => ({ ...s, isMuted: true }));
             setSeats(newSeats);
             setIsSettingsOpen(false);
             setMessages(prev => [...prev.slice(-4), { user: 'System', text: 'Global Mute Enabled' }]);
         }}
         seats={seats}
         onKickUser={handleKickUserByIndex}
         onMuteUser={handleMuteUserByIndex}
         announcement={announcement}
         setAnnouncement={setAnnouncement}
         onUserClick={handleViewerClick}
      />

      <InviteModal 
         isOpen={isInviteOpen}
         onClose={() => setIsInviteOpen(false)}
         onInvite={handleInviteUser}
      />
      
      {/* Viewer List Modal */}
      <ViewerListModal 
         isOpen={isViewerListOpen}
         onClose={() => setIsViewerListOpen(false)}
         onItemClick={handleViewerClick}
      />

      {/* Seat Controls for Host */}
      <SeatControlModal 
         seat={activeSeatMenu}
         onClose={() => setActiveSeatMenu(null)}
         onInvite={handleInviteFromSeatMenu}
         onLock={handleLockSeat}
         onCloseSeat={handleCloseSeat}
      />

      {/* Top Bar */}
      <div className="relative z-10 flex flex-col pt-2">
         <div className="flex justify-between items-center px-4">
            <div className="flex items-center gap-2">
            <div className="bg-black/30 backdrop-blur-md rounded-full p-1 pr-4 flex items-center gap-2 cursor-pointer" onClick={() => handleSeatClick(seats[0])}>
                <img src="https://picsum.photos/50/50?random=1" className="w-8 h-8 rounded-full" alt="host" />
                <div className="flex flex-col">
                    <span className="text-white text-xs font-bold flex items-center gap-1">
                        {roomTitle} {isRoomLocked && <Lock size={10} />}
                    </span>
                    <span className="text-white/60 text-[10px]">ID: 123456</span>
                </div>
            </div>
            
            <div className="flex gap-2">
                <button 
                onClick={() => setMode(mode === 'cinema' ? 'normal' : 'cinema')}
                className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${mode === 'cinema' ? 'bg-red-600 text-white shadow-lg shadow-red-500/40' : 'bg-black/30 text-white/80 hover:bg-black/50'}`}
                title="Cinema Mode"
                >
                <Clapperboard size={14} />
                </button>

                <button 
                onClick={() => setMode(mode === 'games' ? 'normal' : 'games')}
                className={`flex items-center justify-center w-8 h-8 rounded-full transition-all ${mode === 'games' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/40' : 'bg-black/30 text-white/80 hover:bg-black/50'}`}
                title="Games Mode"
                >
                <Gamepad2 size={16} />
                </button>
                
                {mode !== 'cinema' && mode !== 'games' && (
                <button 
                    onClick={() => setMode(mode === 'normal' ? 'pk' : 'normal')}
                    className={`flex items-center gap-1 text-[10px] font-bold px-3 py-1.5 rounded-full transition-all ${mode === 'pk' ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/30' : 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white animate-pulse'}`}>
                    <Swords size={12} /> {mode === 'normal' ? 'PK' : 'End'}
                </button>
                )}
            </div>
            </div>

            <div className="flex items-center gap-3">
            <button onClick={() => setIsSettingsOpen(true)} className="text-white/80 hover:text-white transition-colors">
                <Settings size={20} />
            </button>
            <Link to="/" className="text-white/80"><Minimize2 size={20} /></Link>
            <Link to="/" className="text-white/80"><X size={20} /></Link>
            </div>
        </div>
        
        {/* Marquee Announcement */}
        {announcement && (
            <div className="bg-black/40 backdrop-blur-md px-4 py-1 flex items-center gap-2 overflow-hidden border-b border-white/5">
                <Megaphone size={12} className="text-yellow-500 shrink-0" />
                <div className="whitespace-nowrap animate-marquee text-[10px] text-white/90">
                    {announcement}
                </div>
            </div>
        )}

        {/* Scrollable Room Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-24 relative z-10">
            <div className="px-2 pt-2">
                 {/* Only show Welcome banner if NOT in PK mode to save space */}
                 {mode !== 'pk' && <WelcomeBanner />}
                 
                 {mode === 'pk' && (
                     <PKScoreboard 
                        scores={pkScores} 
                        timeLeft={pkTime} 
                        status={pkStatus}
                     />
                 )}
                 
                 {mode === 'cinema' && <CinemaHall />}
                 {mode === 'games' && <GamesGrid />}

                 {/* Seats Grid */}
                 <div className="grid grid-cols-5 gap-y-6 gap-x-2 mt-4 px-2 mb-8 relative">
                      {seats.map((seat) => (
                          <Seat 
                             key={seat.index} 
                             seat={seat} 
                             onClick={handleSeatClick}
                             onToggleMute={isHost ? handleToggleMute : undefined}
                             pkMode={mode === 'pk'}
                          />
                      ))}
                      
                      {/* Visual Divider for PK Mode */}
                      {mode === 'pk' && (
                          <div className="absolute top-0 bottom-0 left-[49.5%] w-1 bg-gradient-to-b from-transparent via-yellow-500/50 to-transparent pointer-events-none z-0"></div>
                      )}
                 </div>
            </div>
        </div>

        {/* Bottom Controls */}
        <div className="fixed bottom-0 left-0 right-0 p-4 pb-safe z-40 bg-gradient-to-t from-black via-black/90 to-transparent">
             <div className="flex items-center gap-3">
                 <div className="flex-1 bg-black/40 backdrop-blur-md rounded-full px-4 py-2 border border-white/10 flex items-center gap-2">
                     <MessageSquare size={16} className="text-white/60" />
                     <form onSubmit={handleSendMessage} className="flex-1">
                        <input 
                            type="text" 
                            value={chatText}
                            onChange={(e) => setChatText(e.target.value)}
                            placeholder="Say hi..." 
                            className="bg-transparent border-none outline-none text-white text-xs w-full placeholder-gray-500"
                        />
                     </form>
                 </div>
                 
                 <button 
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all active:scale-95"
                 >
                     <Smile size={20} />
                 </button>

                 <button 
                    onClick={() => openGiftBox()}
                    className="p-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/30 transition-all active:scale-95 animate-pulse"
                 >
                     <Gift size={20} />
                 </button>

                 <button className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all active:scale-95">
                     <MoreHorizontal size={20} />
                 </button>

                 {isHost && (
                     <button className="p-2.5 rounded-full bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 backdrop-blur-md">
                         <Mic size={20} />
                     </button>
                 )}
             </div>
             
             {/* Emoji Picker */}
             {showEmojiPicker && (
                 <div className="absolute bottom-20 left-4 right-4 bg-black/80 backdrop-blur-xl rounded-2xl p-4 border border-white/10 animate-slide-up grid grid-cols-5 gap-4">
                     {EMOJI_DATA.map((url, i) => (
                         <div key={i} onClick={() => handleSendEmoji(url)} className="cursor-pointer hover:scale-110 transition-transform">
                             <img src={url} className="w-8 h-8 object-contain" />
                         </div>
                     ))}
                 </div>
             )}
        </div>
        
        {/* Chat Overlay (Messages) */}
        <div className="absolute bottom-24 left-4 z-20 w-64 space-y-2 pointer-events-none">
             {messages.map((msg, idx) => (
                 <div key={idx} className="bg-black/30 backdrop-blur-sm rounded-xl px-3 py-1.5 text-xs text-white border border-white/5 animate-fade-in self-start w-fit max-w-full break-words shadow-sm">
                     <span className="font-bold text-yellow-400 opacity-90">{msg.user}: </span>
                     <span className="opacity-90">{msg.text}</span>
                 </div>
             ))}
        </div>
    </div>
  );
}
