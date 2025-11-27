
import React, { useState } from 'react';
import { ArrowLeft, Coins, Shield, Crown, BadgeCheck, Hash, User, Box, ShoppingBag, Check, Gift, Sparkles, Zap, Star, Flame, LayoutGrid, Aperture } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';

// --- TYPES ---
type ItemType = 'frame' | 'entry' | 'nameplate' | 'id' | 'badge';
type Rarity = 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';

interface StoreItem {
  id: string;
  name: string;
  price: number;
  type: ItemType;
  rarity: Rarity;
  description: string;
  previewConfig?: any; // For rendering the SVG/CSS
  image?: string;
}

// --- MOCK DATA ---
const STORE_ITEMS: StoreItem[] = [
  // --- FRAMES ---
  {
    id: 'frame_honor_mr_yash',
    name: 'Honor Mr Yash',
    price: 999999,
    type: 'frame',
    rarity: 'mythic',
    description: 'The supreme symbol of authority. Designed for the Owner.',
    previewConfig: {
      type: 'svg_yash',
      colors: ['#000000', '#FFD700', '#8B0000'], // Black, Gold, Red
    }
  },
  {
    id: 'frame_pak_prince',
    name: 'Owner Pak Prince',
    price: 500000,
    type: 'frame',
    rarity: 'legendary',
    description: 'Royal elegance representing power and pride.',
    previewConfig: {
      type: 'svg_pak',
      colors: ['#006400', '#FFD700', '#FFFFFF'], // Dark Green, Gold, White
    }
  },
  {
    id: 'frame_avg_gif',
    name: 'AVG Gif Frame',
    price: 25000,
    type: 'frame',
    rarity: 'epic',
    description: 'High-tech animated RGB border with glitch effects.',
    previewConfig: {
      type: 'svg_avg',
      colors: ['#00FFFF', '#FF00FF'], // Cyan, Magenta
    }
  },
  {
    id: 'frame_manager',
    name: 'Manager Frame',
    price: 5000,
    type: 'frame',
    rarity: 'rare',
    description: 'Exclusive frame for community managers',
    previewConfig: {
      type: 'css_border',
      css: 'border-blue-500 shadow-[0_0_10px_blue]',
    }
  },
  
  // --- ENTRY EFFECTS ---
  {
    id: 'entry_dragon',
    name: 'Golden Dragon',
    price: 150000,
    type: 'entry',
    rarity: 'legendary',
    description: 'A golden dragon soars across the screen upon entry.',
    image: 'https://cdn-icons-png.flaticon.com/512/1236/1236413.png'
  },
  {
    id: 'entry_thunder',
    name: 'Thunder God',
    price: 80000,
    type: 'entry',
    rarity: 'epic',
    description: 'Lightning strikes and thunder roars when you join.',
    image: 'https://cdn-icons-png.flaticon.com/512/1164/1164927.png'
  },
  {
    id: 'entry_luxury_car',
    name: 'Luxury Convoy',
    price: 50000,
    type: 'entry',
    rarity: 'epic',
    description: 'Arrive in a fleet of black luxury SUVs.',
    image: 'https://cdn-icons-png.flaticon.com/512/3089/3089803.png'
  },

  // --- NAMEPLATES ---
  {
    id: 'np_mr_yash',
    name: 'Honor Mr Yash',
    price: 99999,
    type: 'nameplate',
    rarity: 'mythic',
    description: 'Matching nameplate for the Honor frame.',
    previewConfig: {
        css: 'bg-gradient-to-r from-gray-900 via-red-900 to-black border border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.6)] animate-pulse',
        text: 'text-yellow-400 font-black uppercase tracking-widest'
    }
  },
  {
    id: 'np_pak_prince',
    name: 'Pak Prince',
    price: 40000,
    type: 'nameplate',
    rarity: 'legendary',
    description: 'Green and Gold royal banner.',
    previewConfig: {
        css: 'bg-gradient-to-r from-green-900 via-green-700 to-green-900 border border-yellow-400',
        text: 'text-white font-bold tracking-wider'
    }
  },

  // --- IDS ---
  { id: 'id_888888', name: 'ID: 888888', price: 500000, type: 'id', rarity: 'mythic', description: 'Ultimate Lucky Number' },
  { id: 'id_5201314', name: 'ID: 5201314', price: 100000, type: 'id', rarity: 'legendary', description: 'Forever Love' },
  { id: 'id_786786', name: 'ID: 786786', price: 80000, type: 'id', rarity: 'epic', description: 'Blessed Number' },
];

const RARITY_COLORS: Record<Rarity, string> = {
    common: 'text-gray-400 border-gray-600',
    rare: 'text-blue-400 border-blue-500/50 shadow-blue-500/20',
    epic: 'text-purple-400 border-purple-500/50 shadow-purple-500/20',
    legendary: 'text-yellow-400 border-yellow-500/50 shadow-yellow-500/20',
    mythic: 'text-red-500 border-red-500/50 shadow-red-500/20 bg-red-950/10'
};

// --- SVG FRAME COMPONENT ---
const FrameRender = ({ config, size = "md" }: { config: any, size?: "sm" | "md" | "lg" | "xl" }) => {
    const sizeClasses = { sm: "w-12 h-12", md: "w-20 h-20", lg: "w-32 h-32", xl: "w-48 h-48" };
    
    if (config.type === 'svg_yash') {
        return (
            <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
                <div className="absolute inset-0 rounded-full border-[3px] border-yellow-600 animate-[spin_8s_linear_infinite]"></div>
                <div className="absolute inset-[-4px] rounded-full border-[2px] border-red-600 border-dashed animate-[spin_10s_linear_infinite_reverse]"></div>
                <div className="absolute -inset-2 bg-gradient-to-t from-red-900/0 via-red-500/10 to-red-900/0 blur-md animate-pulse"></div>
                <div className="absolute -top-1">
                     <Crown size={size === 'lg' ? 24 : 16} className="text-yellow-500 fill-yellow-500 drop-shadow-[0_0_5px_rgba(255,215,0,0.8)]" />
                </div>
                {/* Simulated Content Holder */}
                <div className="w-[85%] h-[85%] rounded-full bg-gray-900 overflow-hidden relative z-10">
                     <img src="https://picsum.photos/200?random=yash" className="w-full h-full object-cover opacity-80" />
                </div>
                {/* Particles */}
                <div className="absolute inset-0 animate-spin-slow opacity-50 pointer-events-none">
                     <div className="absolute top-0 left-1/2 w-1 h-1 bg-yellow-400 rounded-full shadow-[0_0_5px_gold]"></div>
                     <div className="absolute bottom-0 left-1/2 w-1 h-1 bg-red-500 rounded-full shadow-[0_0_5px_red]"></div>
                </div>
            </div>
        );
    }

    if (config.type === 'svg_pak') {
        return (
            <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
                {/* Crescent Moon Shape Simulation via Border */}
                <div className="absolute inset-0 rounded-full border-l-[4px] border-t-[1px] border-r-[1px] border-b-[4px] border-green-600 rotate-45 animate-pulse"></div>
                <div className="absolute inset-[-2px] rounded-full border border-white/30 animate-[spin_6s_linear_infinite]"></div>
                <div className="absolute -bottom-1 z-20">
                    <div className="bg-green-700 text-[8px] text-white px-2 py-0.5 rounded-full border border-yellow-400 font-bold tracking-widest uppercase">
                        Prince
                    </div>
                </div>
                <div className="w-[88%] h-[88%] rounded-full bg-gray-900 overflow-hidden relative z-10 border border-yellow-500/50">
                    <img src="https://picsum.photos/200?random=pak" className="w-full h-full object-cover opacity-80" />
                </div>
            </div>
        );
    }

    if (config.type === 'svg_avg') {
         return (
            <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
                <div className="absolute inset-[-4px] bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-full blur-sm animate-[spin_2s_linear_infinite]"></div>
                <div className="absolute inset-0 bg-black rounded-full m-[2px] z-0"></div>
                <div className="w-[90%] h-[90%] rounded-full bg-gray-900 overflow-hidden relative z-10">
                     <img src="https://picsum.photos/200?random=avg" className="w-full h-full object-cover opacity-80" />
                </div>
                {/* Glitch Overlay */}
                <div className="absolute inset-0 rounded-full border border-white/20 z-20 mix-blend-overlay"></div>
            </div>
        );
    }

    // Default CSS Border
    return (
        <div className={`${sizeClasses[size]} rounded-full p-0.5 ${config?.css || 'border-2 border-gray-600'} flex items-center justify-center relative`}>
             <img src="https://picsum.photos/200?random=default" className="w-full h-full rounded-full object-cover" />
        </div>
    );
};

export default function StorePage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'frames' | 'entry' | 'nameplates' | 'ids'>('frames');
  const [previewItem, setPreviewItem] = useState<StoreItem | null>(STORE_ITEMS[0]);
  const [ownedItems, setOwnedItems] = useState<string[]>([]);

  const handleBuy = (item: StoreItem) => {
    if (ownedItems.includes(item.id)) {
      showToast("You already own this item!", "info");
      return;
    }
    const confirmed = window.confirm(`Purchase ${item.name} for ${item.price.toLocaleString()} coins?`);
    if (confirmed) {
        setOwnedItems([...ownedItems, item.id]);
        showToast("Purchased Successfully!", "success");
    }
  };

  const filteredItems = STORE_ITEMS.filter(item => {
      if (activeTab === 'frames') return item.type === 'frame';
      if (activeTab === 'entry') return item.type === 'entry';
      if (activeTab === 'nameplates') return item.type === 'nameplate';
      if (activeTab === 'ids') return item.type === 'id';
      return true;
  });

  return (
    <div className="bg-[#0a0a0a] min-h-screen pb-safe flex flex-col text-gray-100 font-sans">
      {/* Premium Header */}
      <div className="sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-md z-40 px-4 py-3 flex items-center justify-between border-b border-white/5">
        <Link to="/profile" className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-600">Premium Store</h1>
        <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-900/40 to-yellow-600/20 border border-yellow-500/30 px-3 py-1 rounded-full text-yellow-500 font-bold text-xs">
          <Coins size={14} fill="currentColor" className="shrink-0" />
          <span>999.9m</span>
        </div>
      </div>

      {/* Preview Stage */}
      <div className="relative w-full h-56 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed flex flex-col items-center justify-center border-b border-white/10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-transparent to-[#0a0a0a]"></div>
          
          {/* Spotlight Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-yellow-500/20 blur-[60px] rounded-full"></div>

          <div className="relative z-10 flex flex-col items-center animate-fade-in">
              {previewItem?.type === 'frame' ? (
                  <FrameRender config={previewItem.previewConfig} size="lg" />
              ) : previewItem?.type === 'nameplate' ? (
                   <div className="flex flex-col items-center gap-4">
                       <div className="w-20 h-20 rounded-full border-2 border-gray-600 bg-gray-800 overflow-hidden">
                           <img src="https://picsum.photos/200?random=prev" className="w-full h-full object-cover" />
                       </div>
                       <div className={`px-4 py-1.5 rounded-full ${previewItem.previewConfig?.css}`}>
                           <span className={`text-sm ${previewItem.previewConfig?.text}`}>Mr Yash</span>
                       </div>
                   </div>
              ) : previewItem?.type === 'entry' ? (
                   <div className="flex flex-col items-center text-center">
                        <img src={previewItem.image} className="w-24 h-24 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] animate-pulse" />
                        <div className="mt-2 text-yellow-400 text-xs font-bold uppercase tracking-widest">Entry Effect</div>
                   </div>
              ) : (
                   <div className="flex flex-col items-center gap-2">
                       <div className="text-4xl font-mono font-black text-white tracking-widest">{previewItem?.name.replace('ID: ', '')}</div>
                       <div className="bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded text-[10px] uppercase font-bold">Preview</div>
                   </div>
              )}

              <div className="mt-4 text-center">
                  <h2 className="text-xl font-bold text-white tracking-wide">{previewItem?.name || 'Select an Item'}</h2>
                  <p className="text-xs text-gray-500 max-w-[200px] mx-auto line-clamp-1">{previewItem?.description}</p>
              </div>
          </div>
      </div>

      {/* Categories */}
      <div className="flex p-4 gap-2 overflow-x-auto no-scrollbar border-b border-white/5 bg-[#0a0a0a]">
        {[
            { id: 'frames', label: 'Frames', icon: Aperture },
            { id: 'entry', label: 'Entry FX', icon: Zap },
            { id: 'nameplates', label: 'Nameplates', icon: BadgeCheck },
            { id: 'ids', label: 'Rare IDs', icon: Hash },
        ].map(cat => (
             <button 
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all border ${activeTab === cat.id ? 'bg-white text-black border-white shadow-lg shadow-white/10' : 'bg-white/5 text-gray-500 border-transparent hover:bg-white/10'}`}
             >
                <cat.icon size={14} /> {cat.label}
             </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="p-4 grid grid-cols-2 gap-3 pb-20">
          {filteredItems.map(item => {
              const isOwned = ownedItems.includes(item.id);
              const colorClass = RARITY_COLORS[item.rarity];

              return (
                  <div 
                    key={item.id}
                    onClick={() => setPreviewItem(item)}
                    className={`bg-[#121212] rounded-2xl p-3 border border-white/5 relative overflow-hidden group cursor-pointer transition-all ${previewItem?.id === item.id ? 'ring-2 ring-yellow-500/50 bg-yellow-900/10' : 'hover:border-white/10'}`}
                  >
                      {/* Rarity Tag */}
                      <div className="absolute top-0 right-0">
                          <div className={`text-[8px] font-bold px-2 py-0.5 rounded-bl-lg uppercase ${item.rarity === 'mythic' ? 'bg-red-600 text-white' : item.rarity === 'legendary' ? 'bg-yellow-500 text-black' : 'bg-gray-800 text-gray-400'}`}>
                              {item.rarity}
                          </div>
                      </div>

                      <div className="h-28 flex items-center justify-center my-2">
                           {item.type === 'frame' ? (
                               <FrameRender config={item.previewConfig} size="md" />
                           ) : item.type === 'nameplate' ? (
                               <div className={`px-2 py-1 rounded-full transform scale-75 ${item.previewConfig?.css}`}>
                                   <span className={`text-[10px] whitespace-nowrap ${item.previewConfig?.text}`}>Mr Yash</span>
                               </div>
                           ) : item.type === 'entry' ? (
                               <img src={item.image} className="w-16 h-16 object-contain" />
                           ) : (
                               <div className="font-mono font-bold text-lg text-white/80">{item.name.replace('ID: ','')}</div>
                           )}
                      </div>

                      <div className="space-y-2">
                          <div>
                              <h3 className={`text-xs font-bold truncate ${item.rarity === 'mythic' ? 'text-red-400' : 'text-gray-200'}`}>{item.name}</h3>
                              <p className="text-[10px] text-gray-500 truncate">{item.description}</p>
                          </div>

                          <button 
                             onClick={(e) => { e.stopPropagation(); handleBuy(item); }}
                             disabled={isOwned}
                             className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all ${isOwned ? 'bg-white/5 text-gray-500' : 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-black hover:from-yellow-500 hover:to-yellow-400'}`}
                          >
                             {isOwned ? (
                                 <>Owned <Check size={12}/></>
                             ) : (
                                 <>
                                    <Coins size={12} fill="currentColor" /> 
                                    {item.price > 1000 ? `${(item.price/1000).toFixed(0)}k` : item.price}
                                 </>
                             )}
                          </button>
                      </div>
                  </div>
              )
          })}
      </div>

    </div>
  );
}
