
import React, { useState } from 'react';
import { ArrowLeft, Crown, Flame, Zap, Shield, Sparkles, Gem, Swords, Skull, Ghost, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const YASH_TIERS = [
    {
        id: 'elite',
        name: 'Yash Elite',
        price: 99,
        gradient: 'from-gray-900 to-red-900',
        accent: 'red',
        icon: Swords,
        benefits: [
            'Exclusive Red Nameplate',
            'Entry Effect: Blood Mist',
            '5,000 Monthly Coins',
            'Elite Profile Badge'
        ]
    },
    {
        id: 'legend',
        name: 'Yash Legend',
        price: 499,
        gradient: 'from-yellow-900 via-orange-800 to-black',
        accent: 'orange',
        icon: Flame,
        benefits: [
            'Legendary Gold Nameplate',
            'Entry Effect: Fire Storm',
            '30,000 Monthly Coins',
            'Kick Immunity (Lower Tiers)',
            'Dedicated Support Line'
        ]
    },
    {
        id: 'god',
        name: 'Yash God',
        price: 999,
        gradient: 'from-black via-red-950 to-black',
        accent: 'red',
        icon: Crown,
        benefits: [
            'Mythic "GOD" Tag',
            'Entry Effect: Lightning God',
            '100,000 Monthly Coins',
            'Absolute Kick Immunity',
            'Global Announcement Access',
            'Invisible Mode'
        ]
    }
];

export default function YashVIPPage() {
    const [selectedTier, setSelectedTier] = useState(1);

    return (
        <div className="min-h-screen bg-black text-white relative overflow-hidden pb-safe">
            {/* Ambient Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-red-900/30 to-transparent"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute top-20 left-10 w-40 h-40 bg-red-600/20 rounded-full blur-[80px]"></div>
                
                {/* Texture */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
            </div>

            {/* Header */}
            <div className="relative z-20 px-4 py-3 flex items-center justify-between">
                <Link to="/profile" className="p-2 -ml-2 text-white/70 hover:text-white transition-colors">
                    <ArrowLeft size={24} />
                </Link>
                <div className="flex items-center gap-2">
                    <Crown size={16} className="text-yellow-500 fill-yellow-500" />
                    <span className="font-black tracking-[0.2em] text-sm text-yellow-500 uppercase">Yash VIP</span>
                </div>
                <div className="w-8"></div>
            </div>

            {/* Hero Section */}
            <div className="relative z-10 flex flex-col items-center mt-6 mb-10">
                <div className="relative">
                    <div className="absolute inset-0 bg-red-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                    <Crown size={80} className="text-yellow-500 relative z-10 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]" />
                    <Sparkles className="absolute -top-4 -right-4 text-white animate-bounce" size={24} />
                    <Flame className="absolute -bottom-2 -left-4 text-red-500 animate-pulse" size={24} />
                </div>
                
                <h1 className="text-4xl font-black italic mt-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-orange-400 to-red-600 drop-shadow-sm tracking-tighter uppercase text-center leading-none">
                    Yash<br/><span className="text-5xl text-white drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]">Supreme</span>
                </h1>
                
                <p className="text-red-200/60 text-xs font-medium tracking-widest mt-3 uppercase border border-red-900/50 px-4 py-1 rounded-full bg-black/40 backdrop-blur-sm">
                    The God Tier Membership
                </p>
            </div>

            {/* Tiers Carousel */}
            <div className="relative z-10 px-4 mb-8">
                <div className="flex overflow-x-auto gap-4 py-4 no-scrollbar snap-x">
                    {YASH_TIERS.map((tier, index) => {
                        const isSelected = index === selectedTier;
                        const Icon = tier.icon;
                        
                        return (
                            <div 
                                key={tier.id}
                                onClick={() => setSelectedTier(index)}
                                className={`snap-center shrink-0 w-[85%] max-w-[300px] rounded-3xl p-[1px] relative cursor-pointer transition-all duration-300 ${isSelected ? 'scale-100 opacity-100 z-10' : 'scale-95 opacity-60 grayscale-[0.8]'}`}
                            >
                                {/* Animated Border Gradient */}
                                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-b ${tier.gradient} opacity-50 blur-sm`}></div>
                                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-tr from-yellow-400 via-red-500 to-black ${isSelected ? 'opacity-100' : 'opacity-0'} transition-opacity`}></div>

                                {/* Card Content */}
                                <div className="bg-black/90 relative rounded-[23px] h-full p-6 overflow-hidden flex flex-col items-center text-center border border-white/10">
                                    {/* Background Glow */}
                                    <div className={`absolute top-0 w-full h-32 bg-gradient-to-b ${tier.gradient} opacity-20`}></div>
                                    
                                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${tier.gradient} flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-white/20 relative z-10`}>
                                        <Icon size={32} className="text-white drop-shadow-md" />
                                    </div>
                                    
                                    <h3 className="text-2xl font-black uppercase italic tracking-wide mb-1 text-white">{tier.name}</h3>
                                    <div className="text-3xl font-bold text-yellow-500 mb-6 flex items-baseline justify-center gap-1">
                                        <span className="text-lg text-yellow-500/50">$</span>{tier.price}
                                        <span className="text-xs text-gray-500 font-normal">/mo</span>
                                    </div>

                                    {/* Divider */}
                                    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>

                                    <div className="w-full space-y-3 text-left">
                                        {tier.benefits.map((benefit, i) => (
                                            <div key={i} className="flex items-start gap-3">
                                                <div className={`mt-0.5 w-4 h-4 rounded-full bg-${tier.accent}-900/50 flex items-center justify-center border border-${tier.accent}-500/30 shrink-0`}>
                                                    <Check size={10} className={`text-${tier.accent}-400`} />
                                                </div>
                                                <span className="text-sm text-gray-300 font-medium leading-tight">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {isSelected && (
                                        <div className="absolute top-4 right-4">
                                            <span className="bg-yellow-500 text-black text-[10px] font-bold px-2 py-0.5 rounded">SELECTED</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Privilege Spotlight */}
            <div className="px-4 pb-24 relative z-10">
                <div className="bg-gradient-to-r from-red-950/40 to-black border border-red-500/20 rounded-2xl p-6 backdrop-blur-md">
                    <h3 className="text-red-400 font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                        <Ghost size={14} /> 
                        God Mode Privileges
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-3">
                         <div className="bg-black/40 p-3 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
                             <Shield className="text-red-500" size={20} />
                             <span className="text-xs font-bold text-gray-200">Anti-Kick</span>
                         </div>
                         <div className="bg-black/40 p-3 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
                             <Gem className="text-yellow-500" size={20} />
                             <span className="text-xs font-bold text-gray-200">Coin Bonus</span>
                         </div>
                         <div className="bg-black/40 p-3 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
                             <Zap className="text-blue-500" size={20} />
                             <span className="text-xs font-bold text-gray-200">Entry FX</span>
                         </div>
                         <div className="bg-black/40 p-3 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
                             <Skull className="text-gray-400" size={20} />
                             <span className="text-xs font-bold text-gray-200">Invisible</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* Sticky Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/90 to-transparent z-40 max-w-md mx-auto">
                <button className="w-full group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-yellow-600 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-200"></div>
                    <div className="relative bg-black rounded-xl py-4 flex items-center justify-center gap-2">
                         <span className="text-white font-black uppercase tracking-wider text-sm">Join {YASH_TIERS[selectedTier].name}</span>
                         <span className="bg-white/20 px-2 py-0.5 rounded text-xs font-bold text-white">${YASH_TIERS[selectedTier].price}</span>
                    </div>
                </button>
                <p className="text-center text-[10px] text-gray-500 mt-2">
                    Recurring monthly subscription. Cancel anytime.
                </p>
            </div>
        </div>
    );
}
