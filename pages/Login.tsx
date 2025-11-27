
import React, { useState } from 'react';
import { Smartphone, CheckCircle2, X, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const YashLogo = () => (
  <div className="flex flex-col items-center justify-center relative z-10 animate-fade-in mb-6">
    <div className="w-40 h-40 relative -mb-4">
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
        <defs>
          <linearGradient id="silver-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="20%" stopColor="#E5E7EB" />
            <stop offset="50%" stopColor="#9CA3AF" />
            <stop offset="80%" stopColor="#4B5563" />
            <stop offset="100%" stopColor="#1F2937" />
          </linearGradient>
          <linearGradient id="bronze-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="20%" stopColor="#FDBA74" />
            <stop offset="50%" stopColor="#B45309" />
            <stop offset="80%" stopColor="#78350F" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>
           <filter id="glow-effect" x="-50%" y="-50%" width="200%" height="200%">
             <feGaussianBlur stdDeviation="4" result="blur" />
             <feComposite in="SourceGraphic" in2="blur" operator="over" />
           </filter>
        </defs>
        
        {/* Left Silver Stroke */}
        <path 
          d="M50 40 C 50 140, 100 160, 130 160 C 150 160, 170 140, 180 90" 
          stroke="url(#silver-sheen)" 
          strokeWidth="22" 
          strokeLinecap="round"
          className="drop-shadow-lg"
        />
        
        {/* Middle Bronze Stroke */}
        <path 
          d="M80 50 C 80 120, 110 140, 135 140 C 150 140, 165 120, 175 95" 
          stroke="url(#bronze-sheen)" 
          strokeWidth="18" 
          strokeLinecap="round"
          className="drop-shadow-lg"
        />
        
        {/* Inner Silver Stroke */}
        <path 
          d="M110 60 C 110 100, 125 120, 140 120 C 150 120, 160 110, 170 100" 
          stroke="url(#silver-sheen)" 
          strokeWidth="14" 
          strokeLinecap="round"
          className="drop-shadow-lg"
        />
        
        {/* Highlight Glint */}
         <circle cx="50" cy="40" r="6" fill="white" opacity="0.6" filter="url(#glow-effect)" />
         <circle cx="170" cy="100" r="4" fill="white" opacity="0.4" filter="url(#glow-effect)" />

      </svg>
    </div>
    
    {/* Text YASH */}
    <div className="relative">
        <h1 className="text-6xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-gray-100 via-gray-300 to-gray-500 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] font-sans" style={{ fontFamily: 'Arial Black, sans-serif' }}>
        YASH
        </h1>
        {/* Reflection */}
        <h1 className="text-6xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-t from-gray-500/30 to-transparent absolute top-full left-0 transform scale-y-[-0.5] origin-top opacity-50 blur-[1px] pointer-events-none" style={{ fontFamily: 'Arial Black, sans-serif' }}>
        YASH
        </h1>
    </div>
  </div>
);

export default function LoginPage({ onLogin }: LoginProps) {
  const [showGoogleLogin, setShowGoogleLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleClick = () => {
    setShowGoogleLogin(true);
    setError('');
    setEmail('');
  };

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Enter an email or phone number');
      return;
    }

    // Strict validation for Gmail ID
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      setError('Please enter a valid Gmail address (ending in @gmail.com)');
      return;
    }

    setIsLoading(true);
    
    // Simulate network delay for authentication
    setTimeout(() => {
      setIsLoading(false);
      setShowGoogleLogin(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col relative overflow-hidden">
      {/* Background & decorative elements */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/600/1000?random=login" 
          className="w-full h-full object-cover opacity-90"
          alt="Login Background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end p-8 pb-12">
        <div className="mb-6 text-center">
          <YashLogo />
          <p className="text-gray-300 text-sm tracking-widest uppercase mt-4 font-medium">Connect • Chat • Party</p>
        </div>

        <div className="space-y-4 w-full max-w-sm mx-auto">
          {/* Facebook */}
          <button 
            onClick={onLogin}
            className="w-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-3 transition-transform active:scale-95 shadow-lg"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span>Continue with Facebook</span>
          </button>

          {/* Google */}
          <button 
             onClick={handleGoogleClick}
             className="w-full bg-white hover:bg-gray-50 text-gray-800 font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-3 transition-transform active:scale-95 shadow-lg"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.11c-.22-.66-.35-1.36-.35-2.11s.13-1.45.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z" />
              <path fill="#EA4335" d="M12 4.62c1.61 0 3.1.56 4.28 1.69L19.4 3.2c-2.09-1.95-4.77-3.2-7.4-3.2C7.7 0 3.99 2.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Phone */}
          <button 
             onClick={onLogin}
             className="w-full bg-[#34D399] hover:bg-[#10B981] text-white font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-3 transition-transform active:scale-95 shadow-lg"
          >
            <Smartphone className="w-6 h-6" />
            <span>Continue with Phone</span>
          </button>
        </div>

        <div className="mt-8 text-center">
            <p className="text-white/60 text-xs flex items-center justify-center gap-2 mb-4">
               <CheckCircle2 size={14} className="text-green-400" />
               I agree to the <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>
            </p>
            <button onClick={onLogin} className="text-white/80 text-sm font-medium hover:text-white underline">
               Log in as Guest
            </button>
        </div>
      </div>

      {/* Google Login Modal */}
      {showGoogleLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-fade-in">
            <div className="bg-white w-full max-w-[400px] rounded-lg p-8 relative shadow-2xl flex flex-col min-h-[420px]">
                 {/* Close button */}
                 <button onClick={() => setShowGoogleLogin(false)} className="absolute top-4 right-4 text-gray-500 hover:bg-gray-100 p-2 rounded-full">
                    <X size={20} />
                 </button>

                 {/* Google Logo */}
                 <div className="flex justify-center mb-4">
                    <svg className="w-12 h-12" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.11c-.22-.66-.35-1.36-.35-2.11s.13-1.45.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z" />
                        <path fill="#EA4335" d="M12 4.62c1.61 0 3.1.56 4.28 1.69L19.4 3.2c-2.09-1.95-4.77-3.2-7.4-3.2C7.7 0 3.99 2.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                 </div>

                 <div className="text-center mb-8">
                     <h2 className="text-2xl font-medium text-gray-800">Sign in</h2>
                     <p className="text-base text-gray-600 mt-2">to continue to Yash Voice Chat</p>
                 </div>

                 <form onSubmit={handleGoogleSubmit} className="flex-1 flex flex-col">
                     <div className="mb-6">
                         <div className={`border rounded px-3 py-2 transition-colors ${error ? 'border-red-600' : 'border-gray-300 focus-within:border-blue-500 ring-1 ring-transparent focus-within:ring-blue-500'}`}>
                             <input 
                                type="text" 
                                className="w-full outline-none text-base text-gray-800 placeholder-gray-500"
                                placeholder="Email or phone"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoFocus
                             />
                         </div>
                         {error ? (
                             <div className="flex items-center gap-2 text-red-600 text-xs mt-2 text-left">
                                 <AlertCircle size={14} /> {error}
                             </div>
                         ) : (
                             <div className="text-blue-600 text-sm font-bold mt-2 cursor-pointer hover:bg-blue-50 inline-block px-1 rounded -ml-1">
                                 Forgot email?
                             </div>
                         )}
                     </div>

                     <div className="text-sm text-gray-600 mb-8 text-left leading-relaxed">
                         To continue, Google will share your name, email address, and language preference with Yash Voice Chat.
                     </div>

                     <div className="mt-auto flex justify-between items-center">
                         <button type="button" className="text-blue-600 font-bold text-sm hover:bg-blue-50 px-4 py-2 rounded">
                             Create account
                         </button>
                         <button 
                            type="submit" 
                            disabled={isLoading}
                            className="bg-[#1a73e8] text-white font-bold px-6 py-2 rounded text-sm hover:bg-[#1557b0] transition-colors disabled:opacity-70 flex items-center gap-2 shadow-sm"
                         >
                            {isLoading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
                            Next
                         </button>
                     </div>
                 </form>
            </div>
        </div>
      )}
    </div>
  );
}
