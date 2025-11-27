import React from 'react';
import { Heart, MessageSquare, Share2, Plus, Gift } from 'lucide-react';
import { Post } from '../types';

const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    user: { id: 'u1', name: 'Yadav Team', avatar: 'https://picsum.photos/50/50?random=50', level: 12 },
    content: 'nice couple .. dekh kar Bura lag raha hai ...... 🥺😭🥺',
    likes: 0,
    comments: 0,
    timeAgo: '20:14'
  },
  {
    id: 'p2',
    user: { id: 'u2', name: 'Akram', avatar: 'https://picsum.photos/50/50?random=51', vipLevel: 3 },
    content: '',
    image: 'https://picsum.photos/400/300?random=52',
    likes: 12,
    comments: 4,
    timeAgo: '19:51'
  },
   {
    id: 'p3',
    user: { id: 'u3', name: 'Rocket Girl', avatar: 'https://picsum.photos/50/50?random=53' },
    content: 'Feeling happy today! 🚀✨',
    image: 'https://picsum.photos/400/200?random=54',
    likes: 124,
    comments: 40,
    timeAgo: '19:28'
  }
];

export default function SquarePage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 sticky top-0 bg-white z-20 border-b border-gray-100">
        <h1 className="text-xl font-bold">Square</h1>
        <button className="text-gray-500 font-medium">Follow</button>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
             <div className="px-3 py-1 bg-yellow-400 rounded-full text-xs font-bold whitespace-nowrap">All</div>
             <div className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600 whitespace-nowrap">India</div>
             <div className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600 whitespace-nowrap">Pakistan</div>
             <div className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600 whitespace-nowrap">Global</div>
        </div>
      </div>

      {/* Feed */}
      <div className="divide-y divide-gray-100">
        {MOCK_POSTS.map(post => (
          <div key={post.id} className="p-4">
            <div className="flex justify-between items-start mb-2">
              <div className="flex gap-3">
                <div className="relative">
                   <img src={post.user.avatar} className="w-10 h-10 rounded-full border-2 border-yellow-400 p-0.5" alt="av" />
                   {post.user.vipLevel && (
                       <div className="absolute -bottom-1 -right-1 bg-blue-500 text-[8px] text-white px-1 rounded-full">VIP</div>
                   )}
                </div>
                <div>
                  <h3 className="font-bold text-sm flex items-center gap-1">
                    {post.user.name} 
                    {post.user.level && <span className="bg-orange-400 text-white text-[9px] px-1 rounded-sm">Lv.{post.user.level}</span>}
                  </h3>
                  <p className="text-gray-400 text-xs">{post.timeAgo}</p>
                </div>
              </div>
              <button className="w-8 h-8 flex items-center justify-center border border-yellow-400 rounded-full text-yellow-500">
                <Plus size={16} />
              </button>
            </div>

            {post.content && <p className="text-gray-800 text-sm mb-3">{post.content}</p>}
            
            {post.image && (
              <div className="rounded-xl overflow-hidden mb-3">
                <img src={post.image} alt="post" className="w-full object-cover max-h-64" />
              </div>
            )}

            <div className="flex items-center justify-between text-gray-500 mt-2">
               <div className="flex gap-6">
                 <button className="flex items-center gap-1 text-sm hover:text-red-500">
                    <Heart size={18} /> {post.likes > 0 && post.likes}
                 </button>
                 <button className="flex items-center gap-1 text-sm hover:text-blue-500">
                    <MessageSquare size={18} /> {post.comments > 0 && post.comments}
                 </button>
                 <button className="flex items-center gap-1 text-sm">
                    <Gift size={18} />
                 </button>
               </div>
               <button>
                 <Share2 size={18} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}