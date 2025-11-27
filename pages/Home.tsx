
import React, { useState } from 'react';
import { Search, Trophy, Calendar, Bell, Flame, ChevronRight, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RoomData } from '../types';

const MOCK_ROOMS: RoomData[] = [
  {
    id: '1',
    title: "Chill Music Lounge",
    host: { id: 'u1', name: 'DJ Snake', avatar: 'https://picsum.photos/100/100?random=99' },
    tags: ['Music', 'Party'],
    viewerCount: 1540,
    coverImage: 'https://picsum.photos/400/200?random=101',
    isLive: true
  },
  {
    id: '2',
    title: "Desi Vibes Only",
    host: { id: 'u2', name: 'Rahul Cool', avatar: 'https://picsum.photos/100/100?random=2' },
    tags: ['Music', 'Chill'],
    viewerCount: 234,
    coverImage: 'https://picsum.photos/400/400?random=11',
    isLive: true
  },
  {
    id: '3',
    title: "Late Night Talks",
    host: { id: 'u3', name: 'Sarah_X', avatar: 'https://picsum.photos/100/100?random=3' },
    tags: ['Love', 'Dating'],
    viewerCount: 89,
    coverImage: 'https://picsum.photos/400/400?random=12',
    isLive: true
  },
  {
    id: '4',
    title: "Poetry & Shayari",
    host: { id: 'u4', name: 'PoetSoul', avatar: 'https://picsum.photos/100/100?random=4' },
    tags: ['Art', 'Voice'],
    viewerCount: 412,
    coverImage: 'https://picsum.photos/400/400?random=13',
    isLive: true
  },
];

const Tabs = () => (
  <div className="flex items-center gap-6 px-4 py-2 bg-white">
    <div className="text-xl font-bold text-black border-b-2 border-yellow-400 pb-1">Popular</div>
    <div className="text-lg font-medium text-gray-500">Following</div>
    <div className="text-lg font-medium text-gray-500">Recent</div>
    <div className="ml-auto flex gap-3 text-gray-600">
      <Trophy size={22} className="text-yellow-500" />
      <Search size={22} />
      <Bell size={22} />
    </div>
  </div>
);

const SubFilters = () => (
  <div className="flex gap-2 overflow-x-auto px-4 py-2 no-scrollbar bg-white shadow-sm">
    <button className="flex items-center gap-1 px-4 py-1.5 bg-yellow-300 rounded-full text-xs font-bold text-black whitespace-nowrap">
      <Flame size={12} fill="currentColor" /> Hot
    </button>
    {['India', 'Pakistan', 'Bangladesh', 'Global', 'Saudi Arabia', 'USA'].map(tag => (
      <button key={tag} className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-gray-600 whitespace-nowrap">
        {tag}
      </button>
    ))}
  </div>
);

const TrendingGlobalWidget = () => (
  <div className="px-4 py-4">
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-black rounded-2xl p-4 text-white relative overflow-hidden shadow-xl">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
       <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -ml-10 -mb-10"></div>
       
       <div className="flex justify-between items-center mb-6 relative z-10">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="text-yellow-400">Trending Global</span>
              <Flame size={16} className="text-orange-500 fill-orange-500" />
            </h2>
            <p className="text-[10px] text-gray-400">Top contributors this week</p>
          </div>
          <button className="text-xs bg-white/10 px-2 py-1 rounded-full flex items-center gap-1 hover:bg-white/20">
             View All <ChevronRight size={12} />
          </button>
       </div>

       {/* Podium */}
       <div className="flex items-end justify-center gap-2 relative z-10 mt-2">
          {/* Rank 2 */}
          <div className="flex flex-col items-center">
             <div className="relative">
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 p-0.5">
                   <img src="https://picsum.photos/100/100?random=77" className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gray-300 text-black text-[9px] font-bold px-1.5 rounded-sm">2</div>
             </div>
             <span className="text-xs mt-1 font-medium truncate w-14 text-center">Reem</span>
             <span className="text-[9px] text-yellow-400">90k</span>
          </div>

          {/* Rank 1 */}
          <div className="flex flex-col items-center -mt-4 mx-2">
             <div className="relative">
                <Crown size={20} className="text-yellow-400 absolute -top-5 left-1/2 transform -translate-x-1/2 animate-bounce-slight" fill="currentColor" />
                <div className="w-16 h-16 rounded-full border-2 border-yellow-400 p-0.5 shadow-[0_0_15px_rgba(250,204,21,0.5)]">
                   <img src="https://picsum.photos/100/100?random=78" className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black text-[10px] font-bold px-2 rounded-sm">1</div>
             </div>
             <span className="text-sm mt-2 font-bold truncate w-20 text-center">Thefahad.sa</span>
             <span className="text-[10px] text-yellow-400 font-bold">214k</span>
          </div>

          {/* Rank 3 */}
          <div className="flex flex-col items-center">
             <div className="relative">
                <div className="w-12 h-12 rounded-full border-2 border-orange-700 p-0.5">
                   <img src="https://picsum.photos/100/100?random=79" className="w-full h-full rounded-full object-cover" />
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-orange-700 text-white text-[9px] font-bold px-1.5 rounded-sm">3</div>
             </div>
             <span className="text-xs mt-1 font-medium truncate w-14 text-center">Abdul</span>
             <span className="text-[9px] text-yellow-400">54k</span>
          </div>
       </div>
    </div>
  </div>
);

export default function HomePage() {
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white">
        <Tabs />
        <SubFilters />
      </div>

      {/* Global Trending Widget */}
      <TrendingGlobalWidget />

      {/* Banner */}
      <div className="px-4 mb-4">
        <div className="w-full h-32 rounded-xl overflow-hidden relative">
          <img src={MOCK_ROOMS[0].coverImage} alt="Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
            <h2 className="text-white font-bold text-xl drop-shadow-md">{MOCK_ROOMS[0].title}</h2>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 px-4">
        {MOCK_ROOMS.slice(1).map((room) => (
          <Link key={room.id} to={`/room/${room.id}`} className="relative group">
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-200 relative">
              <img src={room.coverImage} alt={room.title} className="w-full h-full object-cover" />
              
              {/* Audio Visualizer Overlay */}
              <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-1">
                <div className="flex items-end gap-[2px] h-3">
                  <div className="w-[2px] h-2 bg-yellow-400 animate-pulse"></div>
                  <div className="w-[2px] h-3 bg-yellow-400 animate-pulse delay-75"></div>
                  <div className="w-[2px] h-1 bg-yellow-400 animate-pulse delay-150"></div>
                </div>
                <span className="text-[10px] text-white font-medium">{room.viewerCount}</span>
              </div>

              {/* Host Info */}
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-sm font-semibold truncate">{room.title}</p>
                <p className="text-gray-300 text-xs truncate flex items-center gap-1">
                   {room.host.name}
                </p>
              </div>
            </div>
          </Link>
        ))}
        {/* Fillers to look like screenshot */}
        {[1,2,3,4].map(i => (
             <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-200 relative">
                 <img src={`https://picsum.photos/300/300?random=${i+20}`} className="w-full h-full object-cover grayscale opacity-80" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold bg-black/30 px-3 py-1 rounded-full backdrop-blur-md">Offline</span>
                 </div>
             </div>
        ))}
      </div>
    </div>
  );
}
