
import React, { useState } from 'react';
import { ArrowLeft, Search, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const LANGUAGES = [
  // Suggested
  { code: 'en-US', name: 'English', native: 'English (US)', flag: '🇺🇸', region: 'suggested' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', region: 'suggested' },
  { code: 'ur', name: 'Urdu', native: 'اردو', flag: '🇵🇰', region: 'suggested' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦', region: 'suggested' },
  
  // All
  { code: 'af', name: 'Afrikaans', native: 'Afrikaans', flag: '🇿🇦' },
  { code: 'sq', name: 'Albanian', native: 'Shqip', flag: '🇦🇱' },
  { code: 'am', name: 'Amharic', native: 'አማርኛ', flag: '🇪🇹' },
  { code: 'hy', name: 'Armenian', native: 'Հայերեն', flag: '🇦🇲' },
  { code: 'az', name: 'Azerbaijani', native: 'Azərbaycan', flag: '🇦🇿' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇧🇩' },
  { code: 'bg', name: 'Bulgarian', native: 'Български', flag: '🇧🇬' },
  { code: 'my', name: 'Burmese', native: 'မြန်မာစာ', flag: '🇲🇲' },
  { code: 'km', name: 'Cambodian', native: 'ខ្មែរ', flag: '🇰🇭' },
  { code: 'zh', name: 'Chinese', native: '简体中文', flag: '🇨🇳' },
  { code: 'hr', name: 'Croatian', native: 'Hrvatski', flag: '🇭🇷' },
  { code: 'cs', name: 'Czech', native: 'Čeština', flag: '🇨🇿' },
  { code: 'da', name: 'Danish', native: 'Dansk', flag: '🇩🇰' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', flag: '🇳🇱' },
  { code: 'en-GB', name: 'English', native: 'English (UK)', flag: '🇬🇧' },
  { code: 'et', name: 'Estonian', native: 'Eesti', flag: '🇪🇪' },
  { code: 'fi', name: 'Finnish', native: 'Suomi', flag: '🇫🇮' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷' },
  { code: 'ka', name: 'Georgian', native: 'ქართული', flag: '🇬🇪' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'he', name: 'Hebrew', native: 'עברית', flag: '🇮🇱' },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', flag: '🇭🇺' },
  { code: 'is', name: 'Icelandic', native: 'Íslenska', flag: '🇮🇸' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'kk', name: 'Kazakh', native: 'Қазақ', flag: '🇰🇿' },
  { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷' },
  { code: 'ky', name: 'Kyrgyz', native: 'Кыргызча', flag: '🇰🇬' },
  { code: 'lo', name: 'Lao', native: 'ລາວ', flag: '🇱🇦' },
  { code: 'lv', name: 'Latvian', native: 'Latviešu', flag: '🇱🇻' },
  { code: 'lt', name: 'Lithuanian', native: 'Lietuvių', flag: '🇱🇹' },
  { code: 'mk', name: 'Macedonian', native: 'Македонски', flag: '🇲🇰' },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', flag: '🇲🇾' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  { code: 'mn', name: 'Mongolian', native: 'Монгол', flag: '🇲🇳' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', flag: '🇳🇵' },
  { code: 'no', name: 'Norwegian', native: 'Norsk', flag: '🇳🇴' },
  { code: 'fa', name: 'Persian', native: 'فارسی', flag: '🇮🇷' },
  { code: 'pl', name: 'Polish', native: 'Polski', flag: '🇵🇱' },
  { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇵🇹' },
  { code: 'pt-BR', name: 'Portuguese', native: 'Português (BR)', flag: '🇧🇷' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'ro', name: 'Romanian', native: 'Română', flag: '🇷🇴' },
  { code: 'ru', name: 'Russian', native: 'Русский', flag: '🇷🇺' },
  { code: 'sr', name: 'Serbian', native: 'Српски', flag: '🇷🇸' },
  { code: 'si', name: 'Sinhala', native: 'සිංහල', flag: '🇱🇰' },
  { code: 'sk', name: 'Slovak', native: 'Slovenčina', flag: '🇸🇰' },
  { code: 'sl', name: 'Slovenian', native: 'Slovenščina', flag: '🇸🇮' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', flag: '🇰🇪' },
  { code: 'sv', name: 'Swedish', native: 'Svenska', flag: '🇸🇪' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  { code: 'th', name: 'Thai', native: 'ไทย', flag: '🇹🇭' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', flag: '🇹🇷' },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', flag: '🇺🇦' },
  { code: 'uz', name: 'Uzbek', native: 'Oʻzbek', flag: '🇺🇿' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', flag: '🇻🇳' },
];

export default function LanguagePage() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('en-US');

  const filteredLanguages = LANGUAGES.filter(lang => 
      lang.name.toLowerCase().includes(search.toLowerCase()) || 
      lang.native.toLowerCase().includes(search.toLowerCase())
  );

  const suggested = filteredLanguages.filter(l => l.region === 'suggested');
  const all = filteredLanguages.filter(l => l.region !== 'suggested').sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
        {/* Header */}
        <div className="bg-white sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
            <Link to="/profile" className="p-2 -ml-2 text-gray-600">
                <ArrowLeft size={24} />
            </Link>
            <h1 className="text-lg font-bold">Language</h1>
            <div className="w-8"></div>
        </div>

        {/* Search */}
        <div className="p-4 bg-white">
            <div className="flex items-center gap-2 bg-gray-100 px-4 py-2.5 rounded-xl">
                <Search size={18} className="text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Search language..." 
                    className="bg-transparent outline-none w-full text-sm text-gray-800"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
        </div>

        <div className="pb-8">
            {/* Suggested */}
            {suggested.length > 0 && (
                <div className="mb-6">
                    <h2 className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-4">Suggested</h2>
                    <div className="bg-white border-y border-gray-100">
                        {suggested.map((lang) => (
                            <div 
                                key={lang.code}
                                onClick={() => setSelected(lang.code)}
                                className="flex items-center justify-between px-4 py-3.5 active:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{lang.flag}</span>
                                    <div className="flex flex-col">
                                        <span className={`text-sm font-bold ${selected === lang.code ? 'text-yellow-600' : 'text-gray-800'}`}>{lang.name}</span>
                                        <span className="text-xs text-gray-400">{lang.native}</span>
                                    </div>
                                </div>
                                {selected === lang.code && <Check size={18} className="text-yellow-500" />}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* All Languages */}
            <div>
                <h2 className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">All Languages</h2>
                <div className="bg-white border-y border-gray-100">
                     {all.map((lang) => (
                        <div 
                            key={lang.code}
                            onClick={() => setSelected(lang.code)}
                            className="flex items-center justify-between px-4 py-3.5 active:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{lang.flag}</span>
                                <div className="flex flex-col">
                                    <span className={`text-sm font-bold ${selected === lang.code ? 'text-yellow-600' : 'text-gray-800'}`}>{lang.name}</span>
                                    <span className="text-xs text-gray-400">{lang.native}</span>
                                </div>
                            </div>
                            {selected === lang.code && <Check size={18} className="text-yellow-500" />}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
}
