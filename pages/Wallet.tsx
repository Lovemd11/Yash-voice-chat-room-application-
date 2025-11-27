
import React, { useState } from 'react';
import { ArrowLeft, Coins, CreditCard, History, ChevronRight, ArrowDownLeft, ArrowUpRight, Crown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const RECHARGE_PACKS = [
  { id: 1, price: 0.99, coins: 100000 },
  { id: 2, price: 4.99, coins: 500000 },
  { id: 3, price: 9.99, coins: 1000000 },
  { id: 4, price: 19.99, coins: 2000000 },
];

export default function WalletPage() {
  const [balance, setBalance] = useState<bigint>(1000000000000000000n);
  const [isProcessing, setIsProcessing] = useState<number | null>(null);
  const navigate = useNavigate();

  const handlePurchase = (packId: number, amount: number) => {
    setIsProcessing(packId);
    // Simulate API call
    setTimeout(() => {
      setBalance(prev => prev + BigInt(amount));
      setIsProcessing(null);
      alert(`Successfully recharged ${amount.toLocaleString()} Coins!`);
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
      {/* Header */}
      <div className="sticky top-0 bg-white z-30 px-4 py-3 flex items-center justify-between shadow-sm">
        <Link to="/profile" className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold">Wallet</h1>
        <button className="text-sm font-medium text-gray-600">
           Records
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Balance Card */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg shadow-yellow-200 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-yellow-100 font-medium text-sm mb-1">Current Balance</p>
            <div className="flex items-baseline gap-2 overflow-hidden">
              <Coins size={32} className="text-white fill-white shrink-0" />
              <h2 className="text-2xl font-black tracking-tight truncate" title={balance.toString()}>{balance.toLocaleString()}</h2>
            </div>
            
            {/* Action Buttons in Card */}
            <div className="flex gap-3 mt-6">
                <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-1">
                    <ArrowDownLeft size={16} /> Recharge
                </button>
                <button 
                  onClick={() => navigate('/withdraw')}
                  className="flex-1 bg-black/20 hover:bg-black/30 backdrop-blur-sm py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-1"
                >
                    <ArrowUpRight size={16} /> Withdraw
                </button>
            </div>
          </div>
          {/* Decor */}
          <Coins size={120} className="absolute -right-6 -bottom-8 text-white/20 rotate-12" />
        </div>

        {/* Gold Black Card */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-black rounded-2xl p-4 text-yellow-400 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Crown size={80} />
            </div>
            <div className="relative z-10 flex justify-between items-center">
                <div>
                   <h3 className="font-black text-lg italic tracking-wide">GOLD BLACK</h3>
                   <p className="text-gray-400 text-xs mt-1">Daily 5,000 Coins + Exclusive Badge</p>
                </div>
                <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-yellow-500/20">
                    Subscribe
                </button>
            </div>
        </div>

        {/* Recharge Section */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <CreditCard size={18} className="text-blue-500" />
            Recharge
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            {RECHARGE_PACKS.map((pack) => (
              <button
                key={pack.id}
                disabled={isProcessing !== null}
                onClick={() => handlePurchase(pack.id, pack.coins)}
                className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-2 relative overflow-hidden group active:scale-95 transition-all"
              >
                <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center group-hover:bg-yellow-100 transition-colors">
                  <Coins size={24} className="text-yellow-500 fill-yellow-500" />
                </div>
                <div className="text-center">
                  <span className="block font-black text-gray-800 text-lg">
                    {pack.coins.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">Coins</span>
                </div>
                
                <div className="bg-blue-600 text-white px-6 py-1.5 rounded-full text-sm font-bold mt-1 group-hover:bg-blue-700 transition-colors w-full">
                  {isProcessing === pack.id ? '...' : `$${pack.price}`}
                </div>

                {/* Hot Tag for best value */}
                {pack.price === 19.99 && (
                    <div className="absolute top-0 right-0 bg-red-500 text-white text-[9px] px-2 py-0.5 rounded-bl-lg font-bold">
                        HOT
                    </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Methods Info */}
        <div className="bg-white rounded-xl p-4 mt-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">Supported Methods</h4>
            <div className="flex gap-4 opacity-60 grayscale">
                <div className="h-6 w-10 bg-blue-900 rounded"></div>
                <div className="h-6 w-10 bg-red-600 rounded"></div>
                <div className="h-6 w-10 bg-blue-400 rounded"></div>
            </div>
            <p className="text-[10px] text-gray-400 mt-3 leading-relaxed">
                Recharge issues? Please contact <span className="text-blue-500 underline">Customer Support</span>.
                All purchases are subject to our Terms of Service.
            </p>
        </div>
      </div>
    </div>
  );
}
