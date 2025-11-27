import React from 'react';
import { UserPlus, Gift, Star, Bell } from 'lucide-react';

export default function MessagesPage() {
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="px-4 py-3 sticky top-0 bg-white z-20 flex justify-between items-center">
        <h1 className="text-xl font-bold">Message</h1>
        <div className="text-gray-500">Friend</div>
        <Bell className="text-gray-400" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2 px-4 py-4 mb-2">
        <div className="flex flex-col items-center gap-2 p-3 bg-yellow-50 rounded-xl">
          <div className="w-10 h-10 bg-yellow-200 rounded-full flex items-center justify-center text-yellow-600">
            <UserPlus size={20} />
          </div>
          <span className="text-xs text-gray-600 text-center">Friend request</span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3 bg-purple-50 rounded-xl">
          <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center text-purple-600">
            <Gift size={20} />
          </div>
          <span className="text-xs text-gray-600 text-center">Gift</span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3 bg-green-50 rounded-xl relative">
          <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></div>
          <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center text-green-600">
            <Star size={20} />
          </div>
          <span className="text-xs text-gray-600 text-center">Daily Reward</span>
        </div>
      </div>

      {/* Message List */}
      <div className="px-4">
        {[1].map((_, i) => (
          <div key={i} className="flex gap-3 py-4 border-t border-gray-100">
            <div className="w-12 h-12 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold text-lg">
              Sys
            </div>
            <div className="flex-1">
               <div className="flex justify-between items-center">
                 <h3 className="font-bold text-gray-800">System Official</h3>
                 <span className="text-xs text-gray-400">11-04</span>
               </div>
               <p className="text-gray-500 text-sm mt-1 truncate">I followed you</p>
            </div>
            <div className="flex flex-col items-end justify-center">
               <div className="w-5 h-5 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center">1</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}