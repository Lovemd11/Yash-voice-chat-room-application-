
import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, ChevronLeft, ChevronRight, Gem, Shield, Crown, Zap, Star, Flame, Award, Gift, Eye, Music } from 'lucide-react';
import { Link } from 'react-router-dom';

const romanize = (num: number) => {
  if (num === 0) return '0';
  const lookup: Record<string, number> = {M:1000,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1};
  let roman = '', i;
  for ( i in lookup ) {
    while ( num >= lookup[i] ) {
      roman += i;
      num -= lookup[i];
    }
  }
  return roman;
};

const PRIVILEGES = [
    { icon: Shield, label: "SVIP Tag" },
    { icon: Award, label: "SVIP Badge" },
    { icon: Eye, label: "Visiting Traces" },
    { icon: Gift, label: "SVIP Gifts" },
    { icon: Zap, label: "Online User" },
    { icon: Star, label: "SVIP Emoji" },
    { icon: Crown, label: "Entrance Notice" },
    { icon: Music, label: "Upgraded Broadcast" },
    { icon: Flame, label: "SVIP Frame" },
];

export default function SVIPPage() {
  const [activeLevel, setActiveLevel] = useState(8);

  const prevLevel = Math.max(1, activeLevel - 1);
  const nextLevel = Math.min(15, activeLevel + 1);

  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-x-hidden font-sans pb-safe selection:bg-yellow-500/30">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#2a1a05] via-[#0a0a0a] to-black z-0 pointer-events-none"></div>
        <div className="absolute top-0 w-full h-[500px] bg-gradient-to-b from-yellow-900/10 to-transparent z-0 pointer-events-none"></div>

        {/* Hanging Banners (Simulated) */}
        <div className="absolute top-0 left-4 z-0 flex gap-2 pointer-events-none">
            <div className="w-10 h-48 bg-gradient-to-b from-[#0f2e2e] to-[#041111] border-b border-[#1a4d4d] relative shadow-lg" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)' }}>
                 <div className="w-[1px] h-full bg-[#1a4d4d] mx-auto opacity-30"></div>
                 <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-500/50 rotate-45"></div>
            </div>
             <div className="w-10 h-36 bg-gradient-to-b from-[#0f2e2e] to-[#041111] border-b border-[#1a4d4d] relative shadow-lg mt-4 opacity-80" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)' }}>
                 <div className="w-[1px] h-full bg-[#1a4d4d] mx-auto opacity-30"></div>
            </div>
        </div>

        <div className="absolute top-0 right-4 z-0 flex gap-2 pointer-events-none">
             <div className="w-10 h-36 bg-gradient-to-b from-[#2e0f27] to-[#11040d] border-b border-[#4d1a40] relative shadow-lg mt-4 opacity-80" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)' }}>
                 <div className="w-[1px] h-full bg-[#4d1a40] mx-auto opacity-30"></div>
            </div>
             <div className="w-10 h-48 bg-gradient-to-b from-[#2e0f27] to-[#11040d] border-b border-[#4d1a40] relative shadow-lg" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)' }}>
                 <div className="w-[1px] h-full bg-[#4d1a40] mx-auto opacity-30"></div>
                 <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-500/50 rotate-45"></div>
            </div>
        </div>

        {/* Header */}
        <div className="relative z-20 px-4 py-3 flex items-center justify-between">
            <Link to="/profile" className="p-2 -ml-2 text-yellow-500 hover:text-white transition-colors">
                <ArrowLeft size={24} />
            </Link>
            <h1 className="text-xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-yellow-500 drop-shadow-sm uppercase">SVIP Club</h1>
            <div className="w-8 h-8 rounded-full border border-yellow-500/30 flex items-center justify-center text-yellow-500 hover:bg-yellow-500/10 cursor-pointer">
                <HelpCircle size={18} />
            </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center mt-2 w-full max-w-md mx-auto">
            
            {/* Crest / Emblem Area */}
            <div className="relative w-80 h-80 flex items-center justify-center mb-2">
                {/* Glow behind */}
                <div className="absolute inset-0 bg-blue-600/20 blur-[60px] rounded-full animate-pulse-fast"></div>
                
                {/* Emblem Image (Using a high quality placeholder representing the crest) */}
                <div className="relative w-full h-full transform hover:scale-105 transition-transform duration-500">
                    <img 
                        src="https://cdn-icons-png.flaticon.com/512/9309/9309592.png" 
                        alt="SVIP Emblem" 
                        className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(59,130,246,0.5)]"
                    />
                    
                    {/* Level Text Overlay on Emblem */}
                    <div className="absolute bottom-16 left-0 right-0 text-center">
                        <div className="inline-block relative">
                            <span className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-600 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] tracking-widest" style={{ textShadow: '0 0 10px rgba(234,179,8,0.5)' }}>
                                SVIP {romanize(activeLevel)}
                            </span>
                            {/* Wings on text */}
                            <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-4 h-[2px] bg-yellow-500 shadow-[0_0_5px_gold]"></div>
                            <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-4 h-[2px] bg-yellow-500 shadow-[0_0_5px_gold]"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Level Selector (Curved Line) */}
            <div className="w-full relative h-20 mb-8 overflow-hidden">
                {/* Curve SVG Background */}
                <svg className="absolute top-4 left-0 w-full h-12" viewBox="0 0 400 50" preserveAspectRatio="none">
                    <path d="M0 50 Q 200 0 400 50" fill="none" stroke="url(#lineGradient)" strokeWidth="2" opacity="0.6" />
                    <defs>
                        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="transparent" />
                            <stop offset="50%" stopColor="#ca8a04" />
                            <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Center Active Dot */}
                <div className="absolute top-[18px] left-1/2 transform -translate-x-1/2 w-5 h-5 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full shadow-[0_0_15px_gold] border-2 border-white z-20"></div>

                {/* Level Text Container */}
                <div className="absolute inset-0 flex items-center justify-between px-10 pt-8">
                     {/* Prev Level */}
                     <button 
                        onClick={() => setActiveLevel(prevLevel)}
                        disabled={activeLevel === 1}
                        className={`text-gray-500 text-sm font-bold transition-all transform hover:scale-110 ${activeLevel === 1 ? 'opacity-0' : 'opacity-60'}`}
                     >
                        vip{prevLevel}
                     </button>
                     
                     {/* Current Level */}
                     <div className="flex flex-col items-center transform -translate-y-6 z-30">
                         <span className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-yellow-500 drop-shadow-md">
                            VIP{activeLevel}
                         </span>
                     </div>

                     {/* Next Level */}
                     <button 
                        onClick={() => setActiveLevel(nextLevel)}
                        disabled={activeLevel === 15}
                        className={`text-gray-500 text-sm font-bold transition-all transform hover:scale-110 ${activeLevel === 15 ? 'opacity-0' : 'opacity-60'}`}
                     >
                        vip{nextLevel}
                     </button>
                </div>
                
                {/* Small Dots on Curve */}
                <div className="absolute top-[38px] left-[25%] w-2 h-2 bg-yellow-700/50 rounded-full"></div>
                <div className="absolute top-[38px] right-[25%] w-2 h-2 bg-yellow-700/50 rounded-full"></div>
            </div>

            {/* Purchase Button */}
            <div className="w-full px-10 mb-8 relative z-20">
                <button className="w-full group relative outline-none">
                    {/* Glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
                    
                    {/* Button Shape */}
                    <div className="relative bg-gradient-to-b from-[#4a3b1a] to-[#1a1205] border border-yellow-500/50 rounded-full p-[3px]">
                         {/* Decorative Side Elements */}
                         <div className="absolute top-1/2 -left-3 transform -translate-y-1/2">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                  <path d="M12 2L15 12L22 15L15 18L12 28L9 18L2 15L9 12L12 2Z" fill="#FCD34D" className="drop-shadow-md" transform="scale(0.8)"/>
                              </svg>
                         </div>
                         <div className="absolute top-1/2 -right-3 transform -translate-y-1/2">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                  <path d="M12 2L15 12L22 15L15 18L12 28L9 18L2 15L9 12L12 2Z" fill="#FCD34D" className="drop-shadow-md" transform="scale(0.8)"/>
                              </svg>
                         </div>

                         <div className="bg-gradient-to-b from-[#2e2410] to-black rounded-full px-6 py-3.5 flex flex-col items-center">
                              <span className="text-yellow-100 font-bold text-lg uppercase tracking-wider drop-shadow-md group-hover:text-white transition-colors">Purchase with coins</span>
                         </div>
                    </div>
                </button>
                <p className="text-center text-yellow-500/80 text-xs mt-3 font-medium tracking-wide">
                    {(activeLevel * 50000000).toLocaleString()} gold coins / 30 days
                </p>
            </div>

            {/* Privilege Effect Section */}
            <div className="w-full px-4 mt-4 pb-12">
                <div className="flex items-center justify-center gap-4 mb-6">
                     <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-yellow-600 to-yellow-400 opacity-60"></div>
                     
                     <div className="relative">
                         <span className="text-yellow-200 font-bold italic uppercase tracking-widest text-sm drop-shadow-sm">
                            Privilege Effect
                         </span>
                         {/* Wings Icon */}
                         <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-yellow-500/30">
                            <Crown size={32} />
                         </div>
                     </div>
                     
                     <div className="h-[2px] w-16 bg-gradient-to-l from-transparent via-yellow-600 to-yellow-400 opacity-60"></div>
                </div>
                
                {/* Privileges Grid */}
                <div className="grid grid-cols-3 gap-x-3 gap-y-6 mb-8">
                     {PRIVILEGES.map((priv, idx) => (
                         <div key={idx} className="flex flex-col items-center gap-3 group">
                             <div className="w-14 h-14 rounded-2xl bg-[#14100a] border border-yellow-900/30 flex items-center justify-center shadow-lg group-hover:border-yellow-600/60 transition-colors relative overflow-hidden">
                                 <div className="absolute inset-0 bg-yellow-500/5 group-hover:bg-yellow-500/10 transition-colors"></div>
                                 <priv.icon size={24} className="text-yellow-500 drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]" />
                             </div>
                             <span className="text-[11px] text-yellow-100/70 font-medium text-center leading-tight max-w-[80px]">
                                {priv.label}
                             </span>
                         </div>
                     ))}
                </div>

                {/* Rare Vehicle Card */}
                <div className="relative w-full aspect-[2.2/1] rounded-2xl overflow-hidden border border-yellow-500/30 group cursor-pointer shadow-lg shadow-black/50">
                    <img 
                        src="https://picsum.photos/600/300?random=wolf" 
                        alt="Privilege" 
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
                    
                    {/* Card Content */}
                    <div className="absolute bottom-4 left-5 z-10">
                        <h3 className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                           {romanize(activeLevel)}
                        </h3>
                    </div>
                    
                    <div className="absolute bottom-4 right-5 z-10">
                        <div className="bg-gradient-to-r from-blue-900/80 to-blue-800/80 backdrop-blur-md px-4 py-1.5 rounded-lg border border-blue-400/30 shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                             <span className="text-xs text-blue-100 font-bold uppercase tracking-wide text-shadow-sm">Rare Vehicle</span>
                        </div>
                    </div>
                    
                    {/* Card Border Glow */}
                    <div className="absolute inset-0 border border-yellow-400/20 rounded-2xl pointer-events-none"></div>
                </div>

                <div className="text-center mt-6">
                    <div className="inline-flex items-center gap-2 text-yellow-600/60 text-[10px] font-bold uppercase tracking-[0.2em]">
                        <span className="w-8 h-[1px] bg-yellow-800"></span>
                        Swipe for more
                        <span className="w-8 h-[1px] bg-yellow-800"></span>
                    </div>
                </div>

            </div>
        </div>
    </div>
  );
}
    