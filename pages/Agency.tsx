
import React from 'react';
import { ArrowLeft, Users, TrendingUp, DollarSign, ChevronRight, Copy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';

const MOCK_AGENCY_STATS = {
    totalRevenue: 25400,
    activeHosts: 12,
    newHostsToday: 2,
    agencyId: "AG-88210"
};

const HostItem = ({ name, id, revenue, status }: any) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                <img src={`https://picsum.photos/100/100?random=${id}`} className="w-full h-full object-cover" />
            </div>
            <div>
                <h4 className="text-sm font-bold">{name}</h4>
                <p className="text-xs text-gray-400">ID: {id}</p>
            </div>
        </div>
        <div className="text-right">
            <p className="text-sm font-bold text-green-600">+${revenue}</p>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${status === 'Live' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'}`}>
                {status}
            </span>
        </div>
    </div>
);

export default function AgencyPage() {
  const { copyToClipboard } = useToast();

  return (
    <div className="bg-gray-50 min-h-screen pb-safe">
      <div className="bg-green-600 pb-12 pt-safe">
        <div className="px-4 py-3 flex items-center justify-between text-white">
            <Link to="/profile">
                <ArrowLeft size={24} />
            </Link>
            <h1 className="text-lg font-bold">Agency Center</h1>
            <div className="w-6"></div>
        </div>

        <div className="px-6 mt-4 text-white">
            <p className="text-green-100 text-xs mb-1">Total Agency Revenue</p>
            <h2 className="text-4xl font-bold flex items-baseline gap-1">
                ${MOCK_AGENCY_STATS.totalRevenue.toLocaleString()}
            </h2>
            <div className="flex items-center gap-2 mt-4 bg-white/10 w-fit px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                <span className="text-xs">Agency ID: {MOCK_AGENCY_STATS.agencyId}</span>
                <button 
                  onClick={() => copyToClipboard(MOCK_AGENCY_STATS.agencyId, "Agency ID")}
                  className="hover:text-green-200 transition-colors"
                >
                  <Copy size={12} />
                </button>
            </div>
        </div>
      </div>

      <div className="-mt-8 px-4 space-y-4">
        {/* Quick Stats */}
        <div className="bg-white rounded-xl p-4 shadow-sm flex justify-between divide-x divide-gray-100">
            <div className="flex-1 text-center">
                <p className="text-gray-400 text-xs">Active Hosts</p>
                <p className="text-xl font-bold text-gray-800">{MOCK_AGENCY_STATS.activeHosts}</p>
            </div>
            <div className="flex-1 text-center">
                <p className="text-gray-400 text-xs">New Today</p>
                <p className="text-xl font-bold text-gray-800">+{MOCK_AGENCY_STATS.newHostsToday}</p>
            </div>
            <div className="flex-1 text-center">
                <p className="text-gray-400 text-xs">Rank</p>
                <p className="text-xl font-bold text-gray-800">#42</p>
            </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 gap-3">
             <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col gap-2 hover:bg-green-50 transition-colors cursor-pointer">
                 <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                    <Users size={20} />
                 </div>
                 <span className="font-bold text-sm">Host Management</span>
             </div>
             <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col gap-2 hover:bg-blue-50 transition-colors cursor-pointer">
                 <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <TrendingUp size={20} />
                 </div>
                 <span className="font-bold text-sm">Data Center</span>
             </div>
             <Link to="/withdraw" className="bg-white p-4 rounded-xl shadow-sm flex flex-col gap-2 hover:bg-yellow-50 transition-colors cursor-pointer">
                 <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center">
                    <DollarSign size={20} />
                 </div>
                 <span className="font-bold text-sm">Withdrawal</span>
             </Link>
        </div>

        {/* Recent Hosts Activity */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">Top Hosts</h3>
                <span className="text-xs text-gray-400 flex items-center">View All <ChevronRight size={12}/></span>
            </div>
            <div>
                <HostItem name="Sarah J" id="29102" revenue="450.00" status="Live" />
                <HostItem name="Mike Cool" id="99120" revenue="210.50" status="Offline" />
                <HostItem name="Priya S" id="11029" revenue="180.00" status="Live" />
            </div>
        </div>
      </div>
    </div>
  );
}