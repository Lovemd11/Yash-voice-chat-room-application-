
import React from 'react';
import { ArrowLeft, ChevronRight, Star, Lock, Zap, Shield, Crown, Gift, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const LEVEL_PRIVILEGES = [
  { level: 10, title: 'Public Chat', icon: Sparkles, desc: 'Unlock global chat access', unlocked: true },
  { level: 20, title: 'Emoji Pack', icon: Gift, desc: 'Exclusive animated emojis', unlocked: true },
  { level: 40, title: 'Nameplate', icon: Shield, desc: 'Equip basic nameplates', unlocked: true },
  { level: 60, title: 'Entry Effect', icon: Zap, desc: 'Special room entrance animation', unlocked: true },
  { level: 80, title: 'Create Club', icon: Star, desc: 'Create your own family club', unlocked: true },
  { level: 90, title: 'Prevent Kick', icon: Shield, desc: 'Cannot be kicked from rooms', unlocked: true },
  { level: 100, title: 'Mr Yash Status', icon: Crown, desc: 'Legendary profile badge & aura', unlocked: true },
];

export default function LevelPage() {
  const currentLevel = 99;
  const currentExp = 8540;
  const nextLevelExp = 10000;
  const progress = (currentExp / nextLevelExp) * 100;

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white pb-10 rounded-b-[3rem] relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
           <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-purple-600 rounded-full blur-[100px] opacity-40"></div>
           <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-40"></div>
        </div>

        <div className="relative z-10">
            <div className="px-4 py-3 flex items-center justify-between">
                <Link to="/profile" className="p-2 -ml-2 text-white/80 hover:text-white">
                    <ArrowLeft size={24} />
                </Link>
                <h1 className="text-lg font-bold">Level Centre</h1>
                <div className="px-3 py-1 bg-white/10 rounded-full text-xs backdrop-blur-md">Rules</div>
            </div>

            <div className="flex flex-col items-center mt-6">
                {/* 3D Level Progress Ring */}
                <div className="relative w-40 h-40 flex items-center justify-center mb-4">
                    {/* Outer Glow */}
                    <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                    
                    {/* SVG Progress Circle */}
                    <svg className="w-full h-full -rotate-90">
                        <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                        <circle 
                            cx="80" cy="80" r="70" 
                            stroke="url(#gradient)" 
                            strokeWidth="8" 
                            fill="none" 
                            strokeDasharray="440" 
                            strokeDashoffset={440 - (440 * progress) / 100}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#c084fc" />
                                <stop offset="100%" stopColor="#f472b6" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Inner Content */}
                    <div className="absolute inset-4 rounded-full bg-slate-900 border-4 border-slate-800 flex flex-col items-center justify-center shadow-inner">
                         <span className="text-purple-300 text-xs font-bold uppercase tracking-wider">Current</span>
                         <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-purple-200 italic">
                             {currentLevel}
                         </span>
                         <span className="text-[10px] text-white/50 mt-1">Lv.{currentLevel + 1} Next</span>
                    </div>
                </div>

                <div className="text-center px-8 w-full max-w-sm">
                    <div className="flex justify-between text-xs text-purple-200 mb-1 font-medium">
                        <span>EXP {currentExp.toLocaleString()}</span>
                        <span>{nextLevelExp.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: `${progress}%` }}></div>
                    </div>
                    <p className="text-xs text-white/40 mt-3">Send gifts or chat in rooms to gain EXP.</p>
                </div>
            </div>
        </div>
      </div>

      {/* Privileges List */}
      <div className="px-4 -mt-6 relative z-20 pb-10">
         <div className="bg-white rounded-2xl shadow-xl p-6 min-h-[400px]">
            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Crown size={20} className="text-purple-600 fill-purple-600" />
                Level Privileges
            </h2>

            <div className="space-y-6 relative">
                {/* Vertical Line */}
                <div className="absolute left-[27px] top-4 bottom-4 w-[2px] bg-gray-100"></div>

                {LEVEL_PRIVILEGES.map((priv, idx) => {
                    const isUnlocked = currentLevel >= priv.level;
                    return (
                        <div key={idx} className={`relative flex items-center gap-4 ${isUnlocked ? 'opacity-100' : 'opacity-50 grayscale'}`}>
                            {/* Circle Node */}
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 z-10 border-2 ${isUnlocked ? 'bg-purple-50 border-purple-200 text-purple-600 shadow-purple-100 shadow-lg' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                                <priv.icon size={24} />
                            </div>
                            
                            <div className="flex-1 bg-white border border-gray-100 rounded-xl p-3 shadow-sm flex justify-between items-center group hover:border-purple-100 transition-colors">
                                <div>
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <h3 className="font-bold text-gray-800 text-sm">{priv.title}</h3>
                                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${isUnlocked ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                            Lv.{priv.level}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-400">{priv.desc}</p>
                                </div>
                                
                                {isUnlocked ? (
                                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-md shadow-green-200">
                                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                ) : (
                                    <Lock size={16} className="text-gray-300" />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
         </div>
      </div>
    </div>
  );
}
