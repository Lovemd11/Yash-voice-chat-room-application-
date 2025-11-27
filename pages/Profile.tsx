
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Settings, Copy, Wallet, Store, Crown, Heart, Users, Home, ChevronRight, Globe, HelpCircle, Briefcase, Medal, Flame, Zap, Hexagon, Shield, Hash, Tag, Diamond, Star, Check, Coins, Send, History, User, CheckCircle2, X } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

// Helper to calculate ID Level based on ID length/value (replicated for Profile context)
const getIdLevel = (id: string): number => {
  if (id === '888888' || id === 'Owner Mr Yash') return 100; // Special Case
  if (id.includes('100129201')) return 99; // Legacy Mock ID
  const len = id.length;
  if (len <= 4) return 99;
  if (len === 5) return 80;
  if (len === 6) return 60;
  return 10;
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

// --- Premium Level "SVGA" Component (Duplicated for availability in Profile) ---
const PremiumLevelBadge = ({ level, size = "sm" }: { level: number, size?: "sm" | "md" | "lg" }) => {
  // Determine tier and visual properties
  let tierConfig = {
    bg: "bg-gray-500",
    border: "border-gray-300",
    icon: <Shield size={size === 'sm' ? 8 : 12} className="text-white" />,
    effect: "",
    textColor: "text-white"
  };

  if (level >= 1 && level <= 10) {
    // Tier 1: Iron/Bronze (Simple)
    tierConfig = {
      bg: "bg-gradient-to-br from-stone-400 to-stone-600",
      border: "border-stone-300",
      icon: <Shield size={size === 'sm' ? 8 : 12} className="text-stone-100" />,
      effect: "",
      textColor: "text-stone-100"
    };
  } else if (level >= 11 && level <= 30) {
    // Tier 2: Silver/Cobalt (Shiny)
    tierConfig = {
      bg: "bg-gradient-to-br from-blue-400 to-blue-600",
      border: "border-blue-200",
      icon: <Hexagon size={size === 'sm' ? 8 : 12} className="text-white" />,
      effect: "shadow-[0_0_10px_rgba(59,130,246,0.4)]",
      textColor: "text-white"
    };
  } else if (level >= 31 && level <= 60) {
    // Tier 3: Gold/Noble (Shimmer)
    tierConfig = {
      bg: "bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600",
      border: "border-yellow-200",
      icon: <Crown size={size === 'sm' ? 8 : 12} className="text-white" />,
      effect: "shadow-[0_0_15px_rgba(234,179,8,0.6)] animate-shimmer bg-[length:200%_100%]",
      textColor: "text-white"
    };
  } else if (level >= 61 && level <= 90) {
    // Tier 4: Diamond/Plasma (Neon Glow + Rotation)
    tierConfig = {
      bg: "bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-purple-800",
      border: "border-fuchsia-300",
      icon: <Zap size={size === 'sm' ? 8 : 12} className="text-white fill-white" />,
      effect: "shadow-[0_0_20px_rgba(192,38,211,0.8)] ring-2 ring-fuchsia-400/50",
      textColor: "text-white"
    };
  } else if (level >= 91) {
    // Tier 5: Mr Yash Legendary (God Mode - Complex Animation)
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
      {/* SVGA Simulation Layers */}
      
      {/* 1. Rotating Ring for High Levels */}
      {level > 60 && (
        <div className="absolute inset-[-200%] animate-spin-slow opacity-30">
           <div className={`w-full h-full ${level > 90 ? 'conic-gradient-legendary' : 'conic-gradient-blue'}`}></div>
        </div>
      )}

      {/* 2. Light Sweep for Mid Levels */}
      {level > 30 && level <= 60 && (
        <div className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shimmer"></div>
      )}
      
      {/* 3. Content */}
      <div className="relative z-10 flex items-center gap-1">
        <span className={`${level > 90 ? 'animate-pulse' : ''}`}>{tierConfig.icon}</span>
        <span className={`${textSize} font-black italic ${tierConfig.textColor} drop-shadow-md`}>
          Lv.{level}
        </span>
      </div>

      {/* 4. Particle Effects for Max Level (Simulated) */}
      {level > 90 && (
        <>
          <div className="absolute top-0 left-1/4 w-1 h-1 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
          <div className="absolute bottom-0 right-1/4 w-1 h-1 bg-red-500 rounded-full animate-pulse opacity-75"></div>
        </>
      )}
    </div>
  );
};

// --- 3D SVG Frame Component (Shared) ---
const Avatar3DFrame = ({ children, className }: { children?: React.ReactNode, className?: string }) => (
  <div className={`relative flex items-center justify-center perspective-[800px] ${className}`}>
    {/* Outer 3D Rings */}
    <div className="absolute inset-[-25%] rounded-full border-[3px] border-cyan-400/60 animate-spin-slow" style={{transformStyle: 'preserve-3d', transform: 'rotateX(70deg)'}}></div>
    <div className="absolute inset-[-25%] rounded-full border-[3px] border-pink-500/60 animate-spin-reverse" style={{transformStyle: 'preserve-3d', transform: 'rotateY(70deg)'}}></div>
    
    {/* Holographic Pulse */}
    <div className="absolute inset-[-15%] border border-white/20 rounded-full animate-ping opacity-20"></div>
    
    {/* Inner Glow */}
    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 to-purple-600/30 rounded-full blur-md opacity-50 animate-pulse"></div>

    <div className="relative z-10 animate-float">
        {children}
    </div>
  </div>
);

// --- COIN SELLER FRAME (Exclusive for Owner Mr Yash) ---
const CoinSellerFrame = ({ children, className }: { children?: React.ReactNode, className?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    {/* Outer Glow */}
    <div className="absolute inset-[-20%] bg-yellow-500/20 rounded-full blur-md animate-pulse"></div>

    {/* Animated Rings */}
    <div className="absolute inset-[-10%] rounded-full border-[3px] border-yellow-400 border-dashed animate-[spin_8s_linear_infinite]"></div>
    <div className="absolute inset-[-5%] rounded-full border-[1px] border-white/50 animate-[spin_4s_linear_infinite_reverse]"></div>
    
    {/* Floating Particles (Coins) */}
    <div className="absolute inset-[-25%] animate-[spin_12s_linear_infinite]">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-300 rounded-full shadow-[0_0_5px_gold]"></div>
         <div className="absolute bottom-0 right-1/4 w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
         <div className="absolute top-1/2 -left-2 w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
    </div>

    {/* Bottom Badge */}
    <div className="absolute -bottom-4 z-30 bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-700 text-white text-[8px] font-black px-2 py-0.5 rounded-full border border-white shadow-lg uppercase tracking-wider flex items-center gap-1 transform scale-90">
        <Coins size={8} className="fill-white" /> SELLER
    </div>
    
    <div className="relative z-10">
        {children}
    </div>
  </div>
);


const MenuGridItem = ({ icon: Icon, label, color = "text-yellow-600", bg = "bg-yellow-100" }: any) => (
  <div className="flex flex-col items-center gap-2">
    <div className={`w-10 h-10 ${bg} ${color} rounded-xl flex items-center justify-center shadow-sm`}>
      <Icon size={20} />
    </div>
    <span className="text-xs text-gray-700 font-medium text-center leading-tight">{label}</span>
  </div>
);

const ListItem = ({ icon: Icon, label, value = "", color = "text-gray-400" }: any) => (
  <div className="flex items-center gap-4 py-4 cursor-pointer hover:bg-gray-50 px-2 rounded-lg">
    <Icon className={color} size={22} />
    <span className="text-sm font-medium text-gray-800 flex-1">{label}</span>
    {value && <span className="text-sm text-gray-400 mr-2">{value}</span>}
    <ChevronRight className="text-gray-300" size={18} />
  </div>
);

// --- COIN SELLER MODAL COMPONENT ---
const CoinSellerModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [targetId, setTargetId] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleTransfer = () => {
    if (!targetId || !amount) {
        showToast("Please enter user ID and amount", "error");
        return;
    }
    setLoading(true);
    setTimeout(() => {
       setLoading(false);
       showToast(`Successfully transferred ${parseInt(amount).toLocaleString()} coins to ID: ${targetId}`, 'success');
       setTargetId('');
       setAmount('');
       onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in" onClick={onClose}>
        <div className="bg-[#121212] w-full max-w-sm rounded-3xl overflow-hidden border border-yellow-500/30 shadow-[0_0_50px_rgba(234,179,8,0.2)] relative" onClick={e => e.stopPropagation()}>
             {/* Header */}
             <div className="bg-gradient-to-r from-yellow-900 via-[#2a2005] to-black p-5 flex justify-between items-center border-b border-yellow-500/20">
                 <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                         <Crown size={20} className="text-yellow-400 fill-yellow-400" />
                     </div>
                     <div>
                         <h2 className="text-white font-black uppercase tracking-wider text-sm">Coin Agency</h2>
                         <p className="text-[10px] text-yellow-500/60 font-medium tracking-wide">Owner System</p>
                     </div>
                 </div>
                 <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"><X size={18}/></button>
             </div>

             <div className="p-6">
                 {/* Balance Card */}
                 <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-5 mb-6 border border-white/5 flex items-center justify-between relative overflow-hidden">
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                     <div className="relative z-10">
                         <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Agency Stock</p>
                         <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-600 tracking-wider">∞</h3>
                     </div>
                     <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/30 shadow-inner relative z-10">
                         <Coins size={24} className="text-yellow-500" />
                     </div>
                 </div>

                 {/* Input Fields */}
                 <div className="space-y-4">
                     <div>
                         <label className="text-[10px] font-bold text-gray-500 uppercase mb-2 block tracking-wider pl-1">Recipient ID</label>
                         <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 focus-within:border-yellow-500/50 transition-colors shadow-inner">
                             <User size={18} className="text-gray-500" />
                             <input 
                                type="text" 
                                value={targetId}
                                onChange={(e) => setTargetId(e.target.value)}
                                placeholder="Enter User ID"
                                className="bg-transparent text-white text-sm w-full outline-none font-medium placeholder-gray-700"
                             />
                             {targetId.length > 4 && <CheckCircle2 size={18} className="text-green-500 animate-pulse" />}
                         </div>
                     </div>

                     <div>
                         <label className="text-[10px] font-bold text-gray-500 uppercase mb-2 block tracking-wider pl-1">Coin Amount</label>
                         <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 focus-within:border-yellow-500/50 transition-colors shadow-inner">
                             <Coins size={18} className="text-yellow-600" />
                             <input 
                                type="number" 
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0"
                                className="bg-transparent text-white text-sm w-full outline-none font-bold placeholder-gray-700"
                             />
                         </div>
                     </div>
                 </div>

                 {/* Action */}
                 <button 
                    onClick={handleTransfer}
                    disabled={!targetId || !amount || loading}
                    className="w-full mt-8 bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 text-black font-black uppercase tracking-widest py-4 rounded-xl shadow-[0_0_20px_rgba(234,179,8,0.2)] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] relative overflow-hidden group"
                 >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-xl"></div>
                    {loading ? 'Processing...' : (
                        <span className="relative z-10 flex items-center gap-2">Transfer Coins <Send size={16} strokeWidth={3} /></span>
                    )}
                 </button>

                 {/* History Preview */}
                 <div className="mt-8 pt-6 border-t border-white/5">
                     <h4 className="text-[10px] font-bold text-gray-600 uppercase mb-3 flex items-center gap-2 tracking-wider">
                         <History size={12} /> Recent Transfers
                     </h4>
                     <div className="space-y-2.5">
                         {[1,2,3].map(i => (
                             <div key={i} className="flex justify-between items-center text-xs p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                                 <span className="text-gray-400 font-mono">ID: 8821{i}0</span>
                                 <span className="text-yellow-500 font-bold">+50,000</span>
                             </div>
                         ))}
                     </div>
                 </div>
             </div>
        </div>
    </div>
  )
}

export default function ProfilePage() {
  const { copyToClipboard } = useToast();
  const [showSellerModal, setShowSellerModal] = useState(false);
  
  const profileId = "Owner Mr Yash";
  // Mock nameplate logic
  const hasNameplate = true;
  const nameplateCss = 'bg-gradient-to-r from-gray-900 via-red-900 to-black border border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.6)] animate-pulse';
  const nameplateText = 'text-yellow-400 font-black uppercase tracking-widest';

  const isOwnerYash = profileId === "Owner Mr Yash";

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Top Section */}
      <div className="bg-white p-6 pb-2">
         <div className="flex justify-between items-start mb-4">
            <div className="flex gap-4">
                <div className="relative mt-2">
                   {/* Wrapping Profile Avatar in specialized Frame if Owner */}
                   {isOwnerYash ? (
                       <CoinSellerFrame className="w-16 h-16">
                           <div className="w-14 h-14 rounded-full border-2 border-white shadow-md relative z-10 bg-gray-200 overflow-hidden">
                               <img src="https://picsum.photos/100/100?random=99" className="w-full h-full object-cover" alt="me" />
                           </div>
                       </CoinSellerFrame>
                   ) : (
                       <Avatar3DFrame className="w-16 h-16">
                           <div className="w-14 h-14 rounded-full border-2 border-white shadow-md relative z-10 bg-gray-200">
                               <img src="https://picsum.photos/100/100?random=99" className="w-full h-full rounded-full object-cover" alt="me" />
                           </div>
                       </Avatar3DFrame>
                   )}
                   
                   {/* Medals */}
                   <div className="absolute -bottom-2 -right-4 z-20 flex items-center">
                      {/* Standard Medal */}
                      <div className="bg-yellow-400 rounded-full p-1 border border-white shadow-sm relative z-10">
                         <Medal size={10} className="text-white fill-white" />
                      </div>
                      
                      {/* Coin Seller Medal (Owner Exclusive) */}
                      {isOwnerYash && (
                        <div className="bg-green-600 rounded-full p-1 border border-white shadow-sm -ml-2 relative z-0">
                             <Coins size={10} className="text-white fill-white" />
                        </div>
                      )}
                   </div>
                </div>
                
                <div className="flex flex-col justify-center ml-2">
                   <div className="flex items-center gap-2 mb-1">
                      {hasNameplate ? (
                          <div className={`px-4 py-1 rounded-full ${nameplateCss}`}>
                              <span className={`text-sm ${nameplateText}`}>Mr Yash</span>
                          </div>
                      ) : (
                          <h2 className="text-xl font-bold">User_9201</h2>
                      )}
                   </div>
                   
                   <div className="flex items-center gap-2">
                       {/* Premium Level 100 SVGA Badge */}
                      <PremiumLevelBadge level={100} size="sm" />
                      {/* ID Level Added Here */}
                      <IdLevelBadge id={profileId} />
                   </div>
                   
                   {/* Unique ID Design "Mr Yash" */}
                   <div className="flex items-center gap-2 mt-2 bg-gradient-to-r from-yellow-50 to-orange-50 px-2 py-1 rounded-lg border border-yellow-200 w-fit">
                      <div className="w-4 h-4 rounded-full bg-yellow-400 flex items-center justify-center text-[8px] font-black text-white">Y</div>
                      <span className="text-[10px] text-yellow-800 font-bold uppercase tracking-wider">Mr Yash</span>
                      <span className="text-xs font-bold text-gray-700 ml-1">{profileId}</span>
                      <button 
                        onClick={() => copyToClipboard(profileId, "ID")}
                        className="active:scale-95 transition-transform p-1 hover:bg-yellow-100 rounded-full"
                      >
                         <Copy size={12} className="text-gray-400 cursor-pointer hover:text-yellow-600" />
                      </button>
                   </div>
                </div>
            </div>
            <div className="flex items-center gap-4 pt-1">
               <div className="text-center">
                 <div className="font-bold text-lg">5.2k</div>
                 <div className="text-xs text-gray-400">Follow</div>
               </div>
               <div className="text-center">
                 <div className="font-bold text-lg">1.4m</div>
                 <div className="text-xs text-gray-400">Fans</div>
               </div>
            </div>
         </div>

         {/* Yash VIP - Supreme Banner */}
         <Link to="/yash-vip" className="block w-full mb-3 mt-4">
             <div className="relative h-16 rounded-xl overflow-hidden group shadow-lg shadow-red-900/30 border border-red-500/30">
                 {/* Animated Background */}
                 <div className="absolute inset-0 bg-black">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 via-black to-red-900/80 animate-pulse"></div>
                    <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                 </div>
                 
                 {/* Content */}
                 <div className="relative z-10 flex items-center justify-between px-4 h-full">
                     <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-black flex items-center justify-center border border-yellow-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]">
                             <Crown size={20} className="text-yellow-400 fill-yellow-400" />
                         </div>
                         <div className="flex flex-col">
                             <span className="text-lg font-black italic text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 tracking-wider drop-shadow-sm">
                                 YASH VIP
                             </span>
                             <span className="text-[9px] text-gray-300 font-medium tracking-widest uppercase">
                                 The Ultimate Privilege
                             </span>
                         </div>
                     </div>
                     
                     <div className="flex items-center gap-1 text-yellow-500 font-bold bg-black/40 px-3 py-1 rounded-full border border-yellow-500/30">
                         <span className="text-xs">Active</span>
                         <Check size={14} className="text-green-500" />
                     </div>
                 </div>
                 
                 {/* Light Sweep Effect */}
                 <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:animate-shimmer transition-all"></div>
             </div>
         </Link>

         {/* VIP Banners */}
         <div className="flex gap-2 overflow-x-hidden">
             <Link to="/svip" className="flex-1 bg-gradient-to-r from-gray-800 to-black rounded-lg p-3 text-white flex items-center justify-between h-14 relative overflow-hidden active:scale-95 transition-transform group">
                <span className="font-bold italic z-10 text-yellow-400 flex flex-col leading-none">
                    SVIP <span className="text-[9px] text-white/60 font-normal not-italic">Club</span>
                </span>
                <div className="absolute top-0 right-0 bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-bl-lg z-20 shadow-md">
                   ACTIVE
                </div>
                <div className="absolute right-0 bottom-0 opacity-20">
                   <Crown size={40} />
                </div>
             </Link>
             <Link to="/sip" className="flex-1 bg-gradient-to-r from-yellow-700 to-yellow-900 rounded-lg p-3 text-white flex items-center justify-between h-14 relative overflow-hidden active:scale-95 transition-transform">
                <span className="font-bold italic z-10 text-yellow-200 flex flex-col leading-none">
                    SIP <span className="text-[9px] text-white/60 font-normal not-italic">Privilege</span>
                </span>
                <div className="absolute top-0 right-0 bg-green-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-bl-lg z-20 shadow-md">
                   ACTIVE
                </div>
                 <div className="absolute right-0 bottom-0 opacity-20">
                   <Star size={40} />
                </div>
             </Link>
         </div>
      </div>

      {/* COIN SELLER SYSTEM ENTRY POINT - ONLY FOR OWNER MR YASH */}
      {profileId === "Owner Mr Yash" && (
         <div onClick={() => setShowSellerModal(true)} className="mx-4 mt-4 bg-gradient-to-r from-[#2a1a05] via-[#4d3b0d] to-black border border-yellow-500/50 rounded-xl p-4 flex items-center justify-between shadow-xl shadow-yellow-900/20 cursor-pointer active:scale-95 transition-all relative overflow-hidden group">
            {/* Decorative shines */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
            <div className="absolute -right-6 -bottom-6 text-yellow-500/10">
                <Crown size={80} />
            </div>
            
            <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center border-2 border-white/20 shadow-lg">
                    <Coins size={24} className="text-black fill-black/20" />
                </div>
                <div>
                    <h3 className="text-yellow-100 font-black text-base uppercase tracking-wider flex items-center gap-2">
                        Coin Seller System
                        <span className="bg-yellow-500 text-black text-[9px] px-1.5 py-0.5 rounded font-bold">OWNER</span>
                    </h3>
                    <p className="text-yellow-200/60 text-xs font-medium">Distribute & Manage Agency Coins</p>
                </div>
            </div>
            <ChevronRight className="text-yellow-500" />
         </div>
      )}

      {/* Grid Menu */}
      <div className="bg-white mt-3 p-6 rounded-t-2xl">
         <div className="grid grid-cols-4 gap-y-6">
            <Link to="/wallet">
              <MenuGridItem icon={Wallet} label="Wallet" color="text-yellow-600" bg="bg-yellow-50" />
            </Link>
            
            <Link to="/svip">
              <MenuGridItem icon={Diamond} label="SVIP" color="text-fuchsia-600" bg="bg-fuchsia-50" />
            </Link>

            <Link to="/sip">
              <MenuGridItem icon={Crown} label="SIP" color="text-orange-600" bg="bg-orange-50" />
            </Link>
            
            <Link to="/medals">
               <MenuGridItem icon={Star} label="Medal" color="text-purple-600" bg="bg-purple-50" />
            </Link>
            
            <Link to="/store">
              <MenuGridItem icon={Store} label="Store" color="text-blue-600" bg="bg-blue-50" />
            </Link>

            <Link to="/agency">
              <MenuGridItem icon={Briefcase} label="Agency" color="text-green-600" bg="bg-green-50" />
            </Link>
            
            <Link to="/nameplate">
              <MenuGridItem icon={Tag} label="Nameplate" color="text-pink-600" bg="bg-pink-50" />
            </Link>
            
            <Link to="/level">
              <MenuGridItem icon={Flame} label="Level" color="text-red-500" bg="bg-red-50" />
            </Link>
         </div>
      </div>

      {/* List Menu */}
      <div className="bg-white mt-3 px-4 py-2">
         <Link to="/language">
            <ListItem icon={Globe} label="Language" value="English (US)" />
         </Link>
         <Link to="/feedback">
            <ListItem icon={HelpCircle} label="Feedback" />
         </Link>
         <Link to="/settings">
            <ListItem icon={Settings} label="Settings" />
         </Link>
      </div>

      <CoinSellerModal isOpen={showSellerModal} onClose={() => setShowSellerModal(false)} />
    </div>
  );
}
// Helper for VIP Banner
const StarIcon = ({size}: {size:number}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);
