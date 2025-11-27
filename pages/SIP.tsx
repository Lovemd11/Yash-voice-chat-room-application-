
import React, { useState } from 'react';
import { ArrowLeft, Crown, Shield, Zap, Star, Check, Gem, Volume2, Ghost, Radio, UserPlus, Award, Feather } from 'lucide-react';
import { Link } from 'react-router-dom';

const SIP_TIERS = [
    {
        id: 'noble',
        name: 'Noble',
        price: 9.99,
        color: 'blue',
        gradient: 'from-blue-900 to-slate-900',
        icon: Feather,
        benefits: [
            { text: 'Noble Badge', icon: Shield },
            { text: 'Blue Name', icon: UserPlus },
            { text: 'Daily Coins: 500', icon: Gem }
        ]
    },
    {
        id: 'duke',
        name: 'Duke',
        price: 49.99,
        color: 'purple',
        gradient: 'from-purple-900 to-slate-900',
        icon: Award,
        benefits: [
            { text: 'Duke Badge', icon: Crown },
            { text: 'Purple Name', icon: UserPlus },
            { text: 'Daily Coins: 2,000', icon: Gem },
            { text: 'Entry Effect: Petals', icon: Star }
        ]
    },
    {
        id: 'royal',
        name: 'Royal',
        price: 199.99,
        color: 'yellow',
        gradient: 'from-yellow-700 via-orange-800 to-slate-900',
        icon: Crown,
        benefits: [
            { text: 'Royal Badge', icon: Crown },
            { text: 'Golden Name', icon: UserPlus },
            { text: 'Global Broadcast', icon: Radio },
            { text: 'Kick Immunity (Noble)', icon: Shield },
            { text: 'Entry Effect: Gold Rain', icon: Star }
        ]
    }
];

export default function SIPPage() {
    const [selectedTier, setSelectedTier] = useState(1);

    return (
        <div className="bg-slate-950 min-h-screen pb-safe text-white font-serif">
            {/* Elegant Header */}
            <div className="relative pb-10 overflow-hidden">
                 <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
                 <div className="absolute top-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/fleur-de-lis.png')]"></div>
                 
                 <div className="relative z-10 px-4 py-3 flex items-center justify-between">
                    <Link to="/profile" className="p-2 -ml-2 text-white/60 hover:text-white">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-sm font-bold tracking-[0.3em] text-blue-200 uppercase">SIP Aristocracy</h1>
                    <div className="w-8"></div>
                </div>

                <div className="relative z-10 text-center mt-6 px-6">
                    <div className="inline-block p-3 rounded-full border border-blue-400/30 mb-4 bg-blue-900/10 backdrop-blur-sm">
                        <Crown size={32} className="text-blue-300" />
                    </div>
                    <h2 className="text-4xl font-medium tracking-tight text-white mb-2">
                        Imperial Privilege
                    </h2>
                    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mx-auto mb-3"></div>
                    <p className="text-blue-200/50 text-xs tracking-widest uppercase">
                        Ascend the Throne
                    </p>
                </div>
            </div>

            {/* Tier Cards */}
            <div className="px-4 -mt-2 relative z-20 space-y-4 pb-28">
                {SIP_TIERS.map((tier, index) => {
                    const isSelected = index === selectedTier;
                    const Icon = tier.icon;
                    
                    return (
                        <div 
                            key={tier.id}
                            onClick={() => setSelectedTier(index)}
                            className={`relative rounded-xl overflow-hidden transition-all duration-300 cursor-pointer group ${isSelected ? 'ring-2 ring-blue-400/50 shadow-lg shadow-blue-900/20 scale-[1.02]' : 'opacity-80 scale-100 hover:opacity-100'}`}
                        >
                            {/* Background */}
                            <div className={`absolute inset-0 bg-gradient-to-r ${tier.gradient} opacity-90`}></div>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                            
                            <div className="relative z-10 p-5 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shadow-inner`}>
                                        <Icon size={24} className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white tracking-wide">{tier.name}</h3>
                                        <p className="text-xs text-white/60">${tier.price}/mo</p>
                                    </div>
                                </div>
                                
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-white bg-blue-500' : 'border-white/30 bg-transparent'}`}>
                                    {isSelected && <Check size={14} className="text-white" />}
                                </div>
                            </div>
                            
                            {/* Expanded Details when selected */}
                            {isSelected && (
                                <div className="relative z-10 px-5 pb-5 pt-0 animate-fade-in">
                                    <div className="w-full h-[1px] bg-white/10 mb-3"></div>
                                    <div className="grid grid-cols-2 gap-2">
                                        {tier.benefits.map((benefit, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs text-blue-100/80">
                                                <benefit.icon size={12} className="opacity-70" />
                                                <span>{benefit.text}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-950/80 backdrop-blur-md border-t border-white/5 z-50 max-w-md mx-auto">
                <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs text-blue-200/60 uppercase tracking-wider">Selected Plan</span>
                    <span className="text-lg font-bold text-white">{SIP_TIERS[selectedTier].name}</span>
                </div>
                <button className="w-full py-3.5 rounded-lg font-bold text-white uppercase tracking-widest text-xs shadow-lg transition-transform active:scale-95 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600">
                    Subscribe for ${SIP_TIERS[selectedTier].price}
                </button>
            </div>
        </div>
    );
}
