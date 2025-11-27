
import React, { useState } from 'react';
import { ArrowLeft, Landmark, Smartphone, Globe, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

type Country = 'IN' | 'PK';
type PaymentMethod = 'bank' | 'upi' | 'easypaisa' | 'jazzcash';

export default function WithdrawPage() {
  const [country, setCountry] = useState<Country>('IN');
  const [method, setMethod] = useState<PaymentMethod>('bank');
  const [amount, setAmount] = useState('');

  // Switch method based on country change
  const handleCountryChange = (c: Country) => {
      setCountry(c);
      if (c === 'IN') setMethod('upi');
      if (c === 'PK') setMethod('easypaisa');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
       {/* Header */}
       <div className="bg-white sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
        <Link to="/wallet" className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold">Withdraw</h1>
        <div className="w-8"></div>
      </div>

      <div className="p-4 space-y-6">
          {/* Income Display */}
          <div className="bg-gray-900 rounded-2xl p-6 text-white text-center">
             <p className="text-gray-400 text-xs mb-1">Withdrawable Balance</p>
             <h2 className="text-3xl font-bold">$1,240.50</h2>
             <p className="text-xs text-gray-500 mt-2">Min. withdrawal $10</p>
          </div>

          {/* Amount Input */}
          <div className="bg-white p-4 rounded-xl shadow-sm">
             <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Withdraw Amount</label>
             <div className="flex items-center gap-2 border-b-2 border-gray-100 pb-2 focus-within:border-yellow-400 transition-colors">
                 <span className="text-2xl font-bold text-gray-400">$</span>
                 <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00" 
                    className="w-full text-3xl font-bold outline-none bg-transparent"
                 />
             </div>
          </div>

          {/* Posting System / Payment Binding */}
          <div>
              <h3 className="font-bold text-gray-800 mb-3">Withdrawal Destination</h3>
              
              {/* Country Selection */}
              <div className="flex bg-white p-1 rounded-xl shadow-sm mb-4">
                  <button 
                    onClick={() => handleCountryChange('IN')}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${country === 'IN' ? 'bg-yellow-100 text-yellow-700' : 'text-gray-400'}`}>
                     <span className="text-lg">🇮🇳</span> India
                  </button>
                  <button 
                    onClick={() => handleCountryChange('PK')}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${country === 'PK' ? 'bg-green-100 text-green-700' : 'text-gray-400'}`}>
                     <span className="text-lg">🇵🇰</span> Pakistan
                  </button>
              </div>

              {/* Method Tabs */}
              <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
                 {country === 'IN' && (
                     <>
                        <MethodTab active={method === 'upi'} onClick={() => setMethod('upi')} icon={Smartphone} label="UPI" />
                        <MethodTab active={method === 'bank'} onClick={() => setMethod('bank')} icon={Landmark} label="Bank Transfer" />
                     </>
                 )}
                 {country === 'PK' && (
                     <>
                        <MethodTab active={method === 'easypaisa'} onClick={() => setMethod('easypaisa')} icon={Smartphone} label="Easypaisa" />
                        <MethodTab active={method === 'jazzcash'} onClick={() => setMethod('jazzcash')} icon={Smartphone} label="JazzCash" />
                        <MethodTab active={method === 'bank'} onClick={() => setMethod('bank')} icon={Landmark} label="Bank Transfer" />
                     </>
                 )}
              </div>

              {/* Binding Form */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-sm flex items-center gap-2">
                          {method === 'bank' && 'Bank Account Details'}
                          {method === 'upi' && 'UPI ID Details'}
                          {method === 'easypaisa' && 'Easypaisa Account'}
                          {method === 'jazzcash' && 'JazzCash Account'}
                      </h4>
                      <span className="text-[10px] bg-green-100 text-green-600 px-2 py-1 rounded-full flex items-center gap-1">
                          <CheckCircle size={10} /> Verified
                      </span>
                  </div>

                  <div className="space-y-4">
                      {/* Dynamic Fields based on Method */}
                      
                      {/* Name Field (Common) */}
                      <div className="space-y-1">
                          <label className="text-xs text-gray-400">Account Holder Name</label>
                          <input type="text" className="w-full bg-gray-50 p-3 rounded-lg text-sm font-medium outline-none focus:ring-2 ring-yellow-400/50" placeholder="Enter full name" />
                      </div>

                      {/* India UPI */}
                      {country === 'IN' && method === 'upi' && (
                          <div className="space-y-1">
                              <label className="text-xs text-gray-400">UPI ID (VPA)</label>
                              <input type="text" className="w-full bg-gray-50 p-3 rounded-lg text-sm font-medium outline-none focus:ring-2 ring-yellow-400/50" placeholder="username@upi" />
                          </div>
                      )}

                      {/* India Bank */}
                      {country === 'IN' && method === 'bank' && (
                          <>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-400">Account Number</label>
                                <input type="number" className="w-full bg-gray-50 p-3 rounded-lg text-sm font-medium outline-none focus:ring-2 ring-yellow-400/50" placeholder="0000000000" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-400">IFSC Code</label>
                                <input type="text" className="w-full bg-gray-50 p-3 rounded-lg text-sm font-medium outline-none focus:ring-2 ring-yellow-400/50" placeholder="SBIN000...." />
                            </div>
                          </>
                      )}

                      {/* Pakistan Mobile Wallets */}
                      {country === 'PK' && (method === 'easypaisa' || method === 'jazzcash') && (
                          <div className="space-y-1">
                              <label className="text-xs text-gray-400">Mobile Number</label>
                              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                                  <span className="text-gray-500 text-sm font-bold">+92</span>
                                  <input type="number" className="bg-transparent w-full text-sm font-medium outline-none" placeholder="3001234567" />
                              </div>
                          </div>
                      )}

                      {/* Pakistan Bank */}
                      {country === 'PK' && method === 'bank' && (
                          <>
                             <div className="space-y-1">
                                <label className="text-xs text-gray-400">IBAN / Account No.</label>
                                <input type="text" className="w-full bg-gray-50 p-3 rounded-lg text-sm font-medium outline-none focus:ring-2 ring-yellow-400/50" placeholder="PK36 MEZN..." />
                            </div>
                             <div className="space-y-1">
                                <label className="text-xs text-gray-400">Bank Name</label>
                                <input type="text" className="w-full bg-gray-50 p-3 rounded-lg text-sm font-medium outline-none focus:ring-2 ring-yellow-400/50" placeholder="e.g. Meezan Bank" />
                            </div>
                          </>
                      )}

                      <button className="w-full bg-black text-white py-4 rounded-xl font-bold mt-4 hover:bg-gray-800 transition-colors">
                          Confirm & Withdraw
                      </button>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}

const MethodTab = ({ active, onClick, icon: Icon, label }: any) => (
    <button 
        onClick={onClick}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${active ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200'}`}
    >
        <Icon size={14} /> {label}
    </button>
);
