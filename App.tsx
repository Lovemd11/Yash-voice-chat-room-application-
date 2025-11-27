
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Compass, MessageCircle, User, Mic2 } from 'lucide-react';

import HomePage from './pages/Home';
import SquarePage from './pages/Square';
import MessagesPage from './pages/Messages';
import ProfilePage from './pages/Profile';
import RoomPage from './pages/Room';
import StorePage from './pages/Store';
import LoginPage from './pages/Login';
import WalletPage from './pages/Wallet';
import AgencyPage from './pages/Agency';
import WithdrawPage from './pages/Withdraw';
import MedalsPage from './pages/Medals';
import NameplatePage from './pages/Nameplate';
import LevelPage from './pages/Level';
import SIPPage from './pages/SIP';
import SVIPPage from './pages/SVIP';
import YashVIPPage from './pages/YashVIP';
import LanguagePage from './pages/Language';
import SettingsPage from './pages/Settings';
import FeedbackPage from './pages/Feedback';
import { ToastProvider } from './contexts/ToastContext';

const Navigation = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  // Hide nav bar inside a room
  if (location.pathname.startsWith('/room/')) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe pt-2 px-6 flex justify-between items-center z-50 h-[70px]">
      <Link to="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-yellow-500' : 'text-gray-400'}`}>
        <Home size={24} fill={isActive('/') ? "currentColor" : "none"} />
        <span className="text-xs font-medium">Home</span>
      </Link>
      
      <Link to="/square" className={`flex flex-col items-center gap-1 ${isActive('/square') ? 'text-yellow-500' : 'text-gray-400'}`}>
        <Compass size={24} fill={isActive('/square') ? "currentColor" : "none"} />
        <span className="text-xs font-medium">Square</span>
      </Link>

      {/* Center "Go Live" or "Room" Button */}
      <div className="-mt-8 bg-gradient-to-tr from-yellow-400 to-orange-500 p-3 rounded-full shadow-lg border-4 border-white">
         <Mic2 size={32} color="white" />
      </div>

      <Link to="/messages" className={`flex flex-col items-center gap-1 ${isActive('/messages') ? 'text-yellow-500' : 'text-gray-400'}`}>
        <div className="relative">
          <MessageCircle size={24} fill={isActive('/messages') ? "currentColor" : "none"} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">9</span>
        </div>
        <span className="text-xs font-medium">Message</span>
      </Link>

      <Link to="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-yellow-500' : 'text-gray-400'}`}>
        <User size={24} fill={isActive('/profile') ? "currentColor" : "none"} />
        <span className="text-xs font-medium">Mine</span>
      </Link>
    </div>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <ToastProvider>
      <HashRouter>
        <div className="min-h-screen bg-gray-50 pb-20 max-w-md mx-auto relative shadow-2xl overflow-hidden">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/square" element={<SquarePage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/room/:id" element={<RoomPage />} />
            <Route path="/store" element={<StorePage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/agency" element={<AgencyPage />} />
            <Route path="/withdraw" element={<WithdrawPage />} />
            <Route path="/medals" element={<MedalsPage />} />
            <Route path="/nameplate" element={<NameplatePage />} />
            <Route path="/level" element={<LevelPage />} />
            <Route path="/sip" element={<SIPPage />} />
            <Route path="/svip" element={<SVIPPage />} />
            <Route path="/yash-vip" element={<YashVIPPage />} />
            <Route path="/language" element={<LanguagePage />} />
            <Route path="/settings" element={<SettingsPage onLogout={() => setIsAuthenticated(false)} />} />
            <Route path="/feedback" element={<FeedbackPage />} />
          </Routes>
          <Navigation />
        </div>
      </HashRouter>
    </ToastProvider>
  );
}