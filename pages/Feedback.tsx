
import React, { useState } from 'react';
import { ArrowLeft, Bug, Lightbulb, Wallet, UserX, HelpCircle, Image as ImageIcon, CheckCircle2, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const FEEDBACK_TYPES = [
  { id: 'bug', label: 'Bug Report', icon: Bug, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 'suggestion', label: 'Suggestion', icon: Lightbulb, color: 'text-yellow-500', bg: 'bg-yellow-50' },
  { id: 'payment', label: 'Payment', icon: Wallet, color: 'text-green-500', bg: 'bg-green-50' },
  { id: 'account', label: 'Account', icon: UserX, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'other', label: 'Other', icon: HelpCircle, color: 'text-gray-500', bg: 'bg-gray-50' },
];

export default function FeedbackPage() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('bug');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [images, setImages] = useState<number[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      alert("Please describe your issue.");
      return;
    }
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
        navigate('/profile');
    }, 2000);
  };

  const addImage = () => {
      if (images.length < 3) {
          setImages([...images, Date.now()]);
      }
  };

  const removeImage = (index: number) => {
      setImages(images.filter((_, i) => i !== index));
  };

  if (submitted) {
      return (
          <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} className="text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Thank You!</h2>
              <p className="text-gray-500 text-center text-sm">
                  Your feedback has been received. <br/>We appreciate your help in making our app better.
              </p>
          </div>
      );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
      {/* Header */}
      <div className="bg-white sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
        <Link to="/profile" className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold">Feedback</h1>
        <div className="w-8"></div>
      </div>

      <div className="p-4 max-w-lg mx-auto">
         <form onSubmit={handleSubmit}>
             {/* Feedback Type */}
             <div className="mb-6">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 block">Select Issue Type</label>
                 <div className="grid grid-cols-3 gap-2">
                     {FEEDBACK_TYPES.map((type) => {
                         const isSelected = selectedType === type.id;
                         const Icon = type.icon;
                         return (
                             <div 
                                key={type.id}
                                onClick={() => setSelectedType(type.id)}
                                className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-yellow-400 bg-white shadow-sm' : 'border-transparent bg-white shadow-sm opacity-60 hover:opacity-100'}`}
                             >
                                 <div className={`w-8 h-8 rounded-full flex items-center justify-center ${type.bg}`}>
                                     <Icon size={16} className={type.color} />
                                 </div>
                                 <span className="text-xs font-bold text-gray-700">{type.label}</span>
                             </div>
                         );
                     })}
                 </div>
             </div>

             {/* Description */}
             <div className="mb-6">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Description</label>
                 <div className="relative">
                    <textarea 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Please describe your problem or suggestion in detail..."
                        className="w-full h-32 p-4 rounded-xl border-none shadow-sm outline-none resize-none text-sm text-gray-800 focus:ring-2 focus:ring-yellow-400/50 transition-all placeholder-gray-400"
                        maxLength={500}
                    />
                    <div className="absolute bottom-2 right-2 text-[10px] text-gray-400">
                        {description.length}/500
                    </div>
                 </div>
             </div>

             {/* Screenshot Upload Simulation */}
             <div className="mb-6">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Screenshots (Optional)</label>
                 <div className="flex gap-3 overflow-x-auto py-2">
                     {/* Add Button */}
                     {images.length < 3 && (
                        <div 
                            onClick={addImage}
                            className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-gray-100 hover:border-gray-400 transition-colors shrink-0"
                        >
                            <ImageIcon size={20} className="text-gray-400" />
                            <span className="text-[10px] text-gray-400 font-bold">Add</span>
                        </div>
                     )}

                     {/* Image Previews */}
                     {images.map((id, index) => (
                         <div key={id} className="w-20 h-20 rounded-xl bg-gray-200 relative shrink-0 overflow-hidden border border-gray-200">
                             <img src={`https://picsum.photos/100/100?random=${id}`} className="w-full h-full object-cover" alt="preview" />
                             <button 
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-0.5 hover:bg-red-500 transition-colors"
                             >
                                 <X size={12} />
                             </button>
                         </div>
                     ))}
                 </div>
             </div>

             {/* Contact Info */}
             <div className="mb-8">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Contact (Optional)</label>
                 <input 
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Email or phone number"
                    className="w-full p-3 rounded-xl border-none shadow-sm outline-none text-sm text-gray-800 focus:ring-2 focus:ring-yellow-400/50 transition-all"
                 />
                 <p className="text-[10px] text-gray-400 mt-2">
                     We may contact you for more details regarding your feedback.
                 </p>
             </div>

             {/* Submit Button */}
             <button 
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 active:scale-95 transition-transform"
             >
                 Submit Feedback
             </button>
         </form>
      </div>
    </div>
  );
}
