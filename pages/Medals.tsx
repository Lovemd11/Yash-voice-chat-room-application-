
import React from 'react';
import { ArrowLeft, Shield, Crown, Star, Headphones, Users, Award, Zap, Heart, CheckCircle2, Coins } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MedalProps {
  title: string;
  description: string;
  colors: string;
  icon: React.ReactNode;
  glowColor: string;
  level: string;
}

const MedalCard = ({ title, description, colors, icon, glowColor, level }: MedalProps) => (
  <div className={`relative w-full aspect-[4/5] rounded-3xl overflow-hidden group transition-transform hover:scale-[1.02] active:scale-95`}>
    {/* Background Gradient */}
    <div className={`absolute inset-0 bg-gradient-to-br ${colors} opacity-10`}></div>
    <div className={`absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl shadow-xl ${glowColor}`}></div>

    {/* Content */}
    <div className="relative z-10 h-full flex flex-col items-center justify-center p-6 text-center">
      
      {/* 3D Medal Graphic */}
      <div className="relative mb-6">
         {/* Rotating Ray Effect */}
         <div className="absolute inset-[-50%] bg-gradient-to-tr from-transparent via-white/40 to-transparent w-[200%] h-[200%] animate-spin-slow opacity-50 rounded-full"></div>
         
         <div className={`w-28 h-28 rounded-full bg-gradient-to-br ${colors} flex items-center justify-center shadow-2xl relative z-10 border-4 border-white/30`}>
            <div className="absolute inset-1 rounded-full border border-white/20"></div>
            <div className="absolute inset-0 bg-black/10 rounded-full blur-sm transform translate-y-1"></div>
            
            {/* The Icon */}
            <div className="text-white drop-shadow-md transform scale-125">
               {icon}
            </div>

            {/* Shine */}
            <div className="absolute top-2 right-4 w-6 h-6 bg-white/40 rounded-full blur-md"></div>
         </div>
         
         {/* Ribbons/Decorations below */}
         <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-8 bg-black/20 blur-xl"></div>
      </div>

      <h3 className="text-2xl font-black text-gray-800 tracking-tight uppercase mb-1">{title}</h3>
      <div className={`px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest bg-gradient-to-r ${colors} shadow-md mb-3`}>
         {level}
      </div>
      <p className="text-gray-500 text-xs leading-relaxed font-medium px-4">
        {description}
      </p>

      {/* Lock/Unlock Status - Just visual */}
      <div className="mt-auto pt-4 opacity-50">
         <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto"></div>
      </div>
    </div>
  </div>
);

export default function MedalsPage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
        <Link to="/profile" className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold">Honor Center</h1>
        <div className="w-8"></div>
      </div>

      <div className="p-6">
         <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-gray-800 mb-2">Role Medals</h2>
            <p className="text-gray-400 text-sm">Exclusive badges of authority and honor</p>
         </div>

         <div className="grid gap-6">
            
            {/* 1. OWNER MEDAL */}
            <MedalCard 
               title="Owner" 
               level="Supreme"
               description="The Creator. Holder of absolute authority and vision. The beginning and the end."
               colors="from-yellow-400 via-orange-500 to-red-600"
               glowColor="shadow-yellow-500/40"
               icon={
                 <div className="relative">
                    <Crown size={48} fill="currentColor" />
                    <div className="absolute -top-4 -right-4 text-white animate-pulse">
                       <Zap size={24} fill="currentColor" />
                    </div>
                 </div>
               }
            />

            {/* 6. COIN SELLER MEDAL */}
             <MedalCard 
               title="Coin Seller" 
               level="Official"
               description="The Authorized Merchant. Managing agency funds and coin distribution."
               colors="from-green-500 via-emerald-600 to-green-800"
               glowColor="shadow-green-500/40"
               icon={
                 <div className="relative">
                    <Coins size={48} className="text-white" />
                    <div className="absolute -bottom-1 -right-1 bg-yellow-400 rounded-full p-1 border-2 border-green-600">
                         <CheckCircle2 size={12} className="text-green-800" />
                    </div>
                 </div>
               }
            />

            {/* 2. SUPER ADMIN MEDAL */}
            <MedalCard 
               title="Super Admin" 
               level="Guardian"
               description="The Shield of the Realm. Protecting the community with unyielding strength and justice."
               colors="from-red-600 via-red-800 to-black"
               glowColor="shadow-red-900/40"
               icon={
                 <div className="relative">
                    <Shield size={48} fill="currentColor" />
                    <Star size={20} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-yellow-400 fill-yellow-400" />
                 </div>
               }
            />

            {/* 3. MANAGER MEDAL */}
            <MedalCard 
               title="Manager" 
               level="Executive"
               description="The Operational Core. Ensuring harmony, organization, and growth within the ecosystem."
               colors="from-blue-400 via-blue-600 to-indigo-900"
               glowColor="shadow-blue-500/40"
               icon={
                 <div className="relative">
                    <Award size={48} className="text-white" />
                    <div className="absolute bottom-0 right-0 bg-white rounded-full p-0.5">
                       <CheckCircle2 size={16} className="text-blue-600 fill-blue-600" />
                    </div>
                 </div>
               }
            />

            {/* 4. ASSISTANT MEDAL */}
            <MedalCard 
               title="Assistant" 
               level="Supporter"
               description="The Helping Hand. Dedicated to supporting the leadership and guiding the members."
               colors="from-emerald-400 via-green-500 to-teal-700"
               glowColor="shadow-green-500/40"
               icon={
                 <div className="relative">
                    <Heart size={48} fill="currentColor" />
                    <Users size={24} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-800" />
                 </div>
               }
            />

             {/* 5. CS MEDAL */}
             <MedalCard 
               title="CS Official" 
               level="Service"
               description="The Voice of Care. Solving problems and listening to the community 24/7."
               colors="from-pink-400 via-purple-500 to-purple-800"
               glowColor="shadow-purple-500/40"
               icon={
                 <div className="relative">
                    <Headphones size={48} />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-purple-500"></div>
                 </div>
               }
            />

         </div>
         
         <div className="mt-8 text-center text-xs text-gray-400 pb-8">
            These medals are assigned automatically based on your system role.
         </div>
      </div>
    </div>
  );
}
