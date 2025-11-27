
import React, { useState } from 'react';
import { ArrowLeft, Lock, Check, Gem, Sparkles, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock Data for Nameplates
const NAMEPLATES = [
  { 
    id: 1, 
    name: 'Default', 
    css: 'bg-black/20 border border-transparent', 
    text: 'text-gray-800', 
    price: 0, 
    unlocked: true 
  },
  { 
    id: 999, 
    name: 'Honor Mr Yash', 
    css: 'bg-gradient-to-r from-gray-900 via-red-900 to-black border border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.6)] animate-pulse', 
    text: 'text-yellow-400 font-black uppercase tracking-widest drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]', 
    price: 99999, 
    unlocked: true, 
    isRare: true 
  },
  { 
    id: 2, 
    name: 'Golden Era', 
    css: 'bg-gradient-to-r from-yellow-100 via-yellow-300 to-yellow-100 border border-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]', 
    text: 'text-yellow-900 font-bold', 
    price: 1500, 
    unlocked: false 
  },
  { 
    id: 3, 
    name: 'Rose Lover', 
    css: 'bg-gradient-to-r from-pink-100 via-rose-200 to-pink-100 border border-pink-400', 
    text: 'text-rose-800 font-serif font-bold', 
    price: 2000, 
    unlocked: false 
  },
  { 
    id: 4, 
    name: 'Cyber Neon', 
    css: 'bg-black border border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]', 
    text: 'text-cyan-400 font-mono tracking-widest', 
    price: 5000, 
    unlocked: false 
  },
  { 
    id: 5, 
    name: 'Royal Blue', 
    css: 'bg-gradient-to-r from-blue-800 to-indigo-900 border border-blue-400', 
    text: 'text-blue-100 font-bold', 
    price: 3000, 
    unlocked: false 
  },
  { 
    id: 6, 
    name: 'Forest Spirit', 
    css: 'bg-gradient-to-r from-emerald-100 to-green-200 border border-green-400', 
    text: 'text-green-800 font-bold', 
    price: 2500, 
    unlocked: false 
  },
  { 
    id: 8, 
    name: 'Galaxy Void', 
    css: 'bg-gradient-to-r from-gray-900 via-purple-900 to-black border border-purple-500', 
    text: 'text-purple-200 font-bold', 
    price: 8000, 
    unlocked: false 
  },
];

export default function NameplatePage() {
  const [selected, setSelected] = useState(NAMEPLATES[1]); // Default select "Honor Mr Yash" to show off

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
        <Link to="/profile" className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold">Nameplate Center</h1>
        <div className="w-8"></div>
      </div>

      <div className="p-4 pb-24">
        {/* Preview Section */}
        <div className="bg-white rounded-2xl p-8 mb-6 shadow-sm flex flex-col items-center justify-center relative overflow-hidden border border-gray-100">
           <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
           
           <p className="text-[10px] text-gray-400 mb-8 relative z-10 font-bold uppercase tracking-widest flex items-center gap-1">
              <Sparkles size={12} /> Live Preview
           </p>
           
           <div className="relative z-10 scale-150 transform transition-all duration-300 my-4">
              <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 transition-all duration-300 ${selected.css} min-w-[120px] justify-center shadow-lg`}>
                  {/* Mock Level Badge */}
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 border border-white shadow flex items-center justify-center text-[9px] text-white font-bold">
                    99
                  </div>
                  <span className={`text-xs whitespace-nowrap ${selected.text}`}>Mr Yash</span>
              </div>
           </div>

           <div className="mt-10 relative z-10 text-center">
              <h2 className="text-xl font-black text-gray-800 tracking-tight flex items-center justify-center gap-2">
                 {selected.isRare && <Crown size={20} className="text-yellow-500 fill-yellow-500" />}
                 {selected.name}
              </h2>
              {selected.id !== 1 && (
                  <div className="flex items-center justify-center gap-1.5 text-yellow-600 font-bold text-sm mt-2 bg-yellow-50 px-3 py-1 rounded-full w-fit mx-auto border border-yellow-100">
                      <Gem size={14} fill="currentColor" /> {selected.price.toLocaleString()}
                  </div>
              )}
           </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4">
           {NAMEPLATES.map(plate => (
              <div 
                key={plate.id} 
                onClick={() => setSelected(plate)}
                className={`bg-white rounded-xl p-4 border-2 cursor-pointer transition-all relative overflow-hidden group hover:scale-[1.02] active:scale-95 ${selected.id === plate.id ? 'border-blue-500 shadow-lg shadow-blue-100 ring-2 ring-blue-50' : 'border-transparent shadow-sm hover:border-gray-200'}`}
              >
                  {plate.isRare && (
                      <div className="absolute top-0 right-0 bg-gradient-to-bl from-red-500 to-red-600 text-white text-[8px] font-bold px-2 py-1 rounded-bl-lg z-10 shadow-sm animate-pulse">
                          LIMITED
                      </div>
                  )}
                  
                  <div className="h-16 flex items-center justify-center mb-3 bg-gray-50 rounded-lg">
                      <div className={`px-2 py-1 rounded-full w-[90%] h-8 flex items-center justify-center ${plate.css}`}>
                         <div className={`w-2 h-2 rounded-full bg-white/50 mr-2`}></div>
                         <div className={`h-1.5 w-12 bg-white/50 rounded-full`}></div>
                      </div>
                  </div>

                  <div className="flex justify-between items-end">
                      <div>
                          <p className={`text-xs font-bold leading-tight ${selected.id === plate.id ? 'text-blue-600' : 'text-gray-700'}`}>{plate.name}</p>
                          {plate.price > 0 ? (
                              <p className="text-[10px] text-gray-400 mt-1">{plate.price.toLocaleString()} Coins</p>
                          ) : (
                              <p className="text-[10px] text-gray-400 mt-1">Free</p>
                          )}
                      </div>
                      
                      {selected.id === plate.id && (
                          <div className="bg-blue-500 rounded-full p-1 shadow-md shadow-blue-200">
                              <Check size={10} className="text-white" />
                          </div>
                      )}
                      
                      {!plate.unlocked && selected.id !== plate.id && (
                          <Lock size={14} className="text-gray-300" />
                      )}
                  </div>
              </div>
           ))}
        </div>

        {/* Action Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 pb-safe z-40 max-w-md mx-auto">
            <button className={`w-full py-3.5 rounded-2xl font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${selected.unlocked ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:shadow-orange-200'}`}>
                {selected.unlocked ? 'Equipped' : (
                    <>Purchase for {selected.price.toLocaleString()} <Gem size={16} fill="currentColor" className="text-white" /></>
                )}
            </button>
        </div>
      </div>
    </div>
  );
}
