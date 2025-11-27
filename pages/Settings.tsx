
import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, Shield, Bell, Moon, Trash2, LogOut, Lock, Smartphone, Info, Globe, FileText, ToggleLeft, ToggleRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SettingsProps {
  onLogout?: () => void;
}

const SettingItem = ({ 
  icon: Icon, 
  label, 
  value, 
  onClick, 
  isToggle = false, 
  isToggled = false,
  onToggle,
  color = "text-gray-500",
  danger = false
}: any) => (
  <div 
    onClick={isToggle ? onToggle : onClick}
    className={`flex items-center justify-between p-4 bg-white active:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0 first:rounded-t-xl last:rounded-b-xl ${danger ? 'text-red-500' : 'text-gray-800'}`}
  >
    <div className="flex items-center gap-3">
      {Icon && <Icon size={20} className={danger ? 'text-red-500' : color} />}
      <span className="text-sm font-medium">{label}</span>
    </div>
    
    <div className="flex items-center gap-2">
      {value && <span className="text-xs text-gray-400">{value}</span>}
      
      {isToggle ? (
         <button className={`transition-colors ${isToggled ? 'text-green-500' : 'text-gray-300'}`}>
            {isToggled ? <ToggleRight size={32} fill="currentColor" /> : <ToggleLeft size={32} />}
         </button>
      ) : (
         <ChevronRight size={18} className="text-gray-300" />
      )}
    </div>
  </div>
);

const SectionTitle = ({ title }: { title: string }) => (
  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-4 mb-2 mt-6">{title}</h3>
);

export default function SettingsPage({ onLogout }: SettingsProps) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [sound, setSound] = useState(true);

  const handleClearCache = () => {
    const confirmed = window.confirm("Clear 154MB of cached data?");
    if (confirmed) {
       alert("Cache cleared successfully!");
    }
  };

  const handleLogout = () => {
     if (window.confirm("Are you sure you want to log out?")) {
        if (onLogout) onLogout();
     }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
        <Link to="/profile" className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold">Settings</h1>
        <div className="w-8"></div>
      </div>

      <div className="p-4 pb-12">
         
         {/* Account Security */}
         <SectionTitle title="Account" />
         <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <SettingItem icon={Smartphone} label="Phone Number" value="+91 98****2102" color="text-blue-500" />
            <SettingItem icon={Lock} label="Password" value="Changed 2mo ago" color="text-blue-500" />
            <SettingItem icon={Shield} label="Account Security" color="text-green-500" />
         </div>

         {/* General */}
         <SectionTitle title="General" />
         <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <SettingItem 
               icon={Bell} 
               label="Notifications" 
               isToggle 
               isToggled={notifications} 
               onToggle={() => setNotifications(!notifications)} 
               color="text-yellow-500"
            />
            <Link to="/language">
              <SettingItem icon={Globe} label="Language" value="English" color="text-purple-500" />
            </Link>
            <SettingItem 
               icon={Moon} 
               label="Dark Mode" 
               isToggle 
               isToggled={darkMode} 
               onToggle={() => setDarkMode(!darkMode)} 
               color="text-indigo-500"
            />
             <SettingItem 
               icon={Trash2} 
               label="Clear Cache" 
               value="154.2 MB" 
               onClick={handleClearCache} 
               color="text-gray-500"
            />
         </div>

         {/* About */}
         <SectionTitle title="About" />
         <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <SettingItem icon={Info} label="About Us" color="text-blue-400" />
            <SettingItem icon={FileText} label="Terms of Service" color="text-gray-500" />
            <SettingItem icon={Shield} label="Privacy Policy" color="text-gray-500" />
            <div className="flex items-center justify-between p-4 border-t border-gray-50">
               <span className="text-sm font-medium text-gray-500">Version</span>
               <span className="text-xs text-gray-400">v2.4.0 (Build 20241022)</span>
            </div>
         </div>

         {/* Logout Button */}
         <div className="mt-8">
            <button 
               onClick={handleLogout}
               className="w-full bg-white text-red-500 font-bold py-3.5 rounded-xl shadow-sm active:scale-95 transition-transform flex items-center justify-center gap-2 border border-red-100"
            >
               <LogOut size={20} />
               Log Out
            </button>
         </div>

         <div className="mt-8 text-center">
            <p className="text-[10px] text-gray-400">
               Yash Voice Chat Room © 2024
               <br />
               All rights reserved
            </p>
         </div>
      </div>
    </div>
  );
}
