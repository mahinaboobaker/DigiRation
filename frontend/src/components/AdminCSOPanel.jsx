import React, { useState } from 'react';
import { 
  Building2, 
  PackageCheck, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  Boxes, 
  Truck, 
  ShieldAlert,
  Users,
  Store
} from 'lucide-react';

const AdminCSOPanel = () => {
  const [activeSubTab, setActiveSubTab] = useState('stock');

  const pendingApplications = [
    { id: 'APP-KL-2026-901', name: 'Suresh Kumar', type: 'AAY (Yellow Card Request)', district: 'Ernakulam', status: 'PENDING' },
    { id: 'APP-KL-2026-902', name: 'Fatima Beevi', type: 'PHH (Pink Card Conversion)', district: 'Kochi', status: 'PENDING' }
  ];

  const stockInventory = [
    { commodity: 'Kerala Matta Rice', totalStockTons: 48.5, allocatedTons: 32.0, reorderLevelTons: 10.0 },
    { commodity: 'Fortified Wheat Flour', totalStockTons: 22.0, allocatedTons: 15.5, reorderLevelTons: 5.0 },
    { commodity: 'Refined Sugar', totalStockTons: 8.2, allocatedTons: 6.0, reorderLevelTons: 2.0 },
    { commodity: 'Kerosene Oil (Liters)', totalStockTons: 12000, allocatedTons: 8500, reorderLevelTons: 3000 }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Civil Supplies Officer (CSO) Control Panel</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ernakulam District Public Distribution Administration & FPS Stock Control
              </p>
            </div>
          </div>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-700 p-1.5 rounded-2xl w-full md:w-auto">
          <button
            onClick={() => setActiveSubTab('stock')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'stock' 
                ? 'bg-amber-500 text-slate-950 shadow-md' 
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Stock Inventory
          </button>
          <button
            onClick={() => setActiveSubTab('approvals')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubTab === 'approvals' 
                ? 'bg-amber-500 text-slate-950 shadow-md' 
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            Card Approvals ({pendingApplications.length})
          </button>
        </div>
      </div>

      {activeSubTab === 'stock' ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Boxes className="w-5 h-5 text-amber-500" />
              District Central Godown Stock Status
            </h3>
            <button 
              onClick={() => alert('Dispatch order submitted to Food Corporation of India (FCI)')}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-md transition-all"
            >
              <Truck className="w-4 h-4" />
              <span>Release FPS Stock Dispatch</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stockInventory.map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{item.commodity}</h4>
                    <p className="text-xs text-slate-500">Central Stock Reserve</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    HEALTHY
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500">Allocated to Shops:</span>
                    <span className="text-slate-900 dark:text-white font-bold">{item.allocatedTons} / {item.totalStockTons} Tons</span>
                  </div>

                  <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full" 
                      style={{ width: `${(item.allocatedTons / item.totalStockTons) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-500" />
            Pending Ration Card & Category Applications
          </h3>

          <div className="space-y-3">
            {pendingApplications.map((app) => (
              <div key={app.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-extrabold font-mono text-slate-900 dark:text-white">{app.id}</span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
                      {app.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Applicant: <span className="font-bold text-slate-800 dark:text-slate-200">{app.name}</span> ({app.district} District)</p>
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <button 
                    onClick={() => alert(`Application ${app.id} APPROVED by CSO!`)}
                    className="flex items-center justify-center space-x-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                  <button 
                    onClick={() => alert(`Application ${app.id} REJECTED.`)}
                    className="flex items-center justify-center space-x-1 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminCSOPanel;
