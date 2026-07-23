import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  CreditCard, 
  Receipt, 
  Boxes,
  ArrowUpRight
} from 'lucide-react';

const AnalyticsDashboard = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">State PDS Analytics & Distribution Metrics</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Real-time public distribution statistics for Kerala Civil Supplies</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-500/20">
          <TrendingUp className="w-4 h-4" />
          <span>Live PDS Data Stream Active</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-bold uppercase">Active Cardholders</span>
            <CreditCard className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">1,280,450</p>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center">
            <ArrowUpRight className="w-3.5 h-3.5" /> +4.2% from last month
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-bold uppercase">Monthly Grain Volume</span>
            <Boxes className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">48,250 Tons</p>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center">
            <ArrowUpRight className="w-3.5 h-3.5" /> 98.4% Quotas Distributed
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-bold uppercase">Monthly Transactions</span>
            <Receipt className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">3,940,120</p>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center">
            <ArrowUpRight className="w-3.5 h-3.5" /> 100% Digital QR Validated
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-bold uppercase">Fair Price Shops</span>
            <Users className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">14,230</p>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1">Operational in 14 Districts</p>
        </div>

      </div>

      {/* Visual Chart Bars (Custom CSS/SVG Bars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Category Split */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Ration Card Category Split (Kerala)</h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-amber-600 dark:text-amber-400">Antyodaya (AAY - Yellow Card)</span>
                <span className="text-slate-700 dark:text-slate-300">22% (281,700)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '22%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-rose-600 dark:text-rose-400">Priority Household (PHH - Pink Card)</span>
                <span className="text-slate-700 dark:text-slate-300">45% (576,200)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-rose-600 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-blue-600 dark:text-blue-400">Non-Priority Subsidy (NPS - Blue Card)</span>
                <span className="text-slate-700 dark:text-slate-300">23% (294,500)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '23%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-500 dark:text-slate-400">Non-Subsidized (NPNS - White Card)</span>
                <span className="text-slate-700 dark:text-slate-300">10% (128,050)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-slate-400 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Grain Distribution Graph */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Monthly Distribution Volume (Tons)</h3>

          <div className="h-44 flex items-end justify-between gap-3 pt-6">
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-emerald-500/80 hover:bg-emerald-500 rounded-t-xl transition-all" style={{ height: '55%' }}></div>
              <span className="text-[10px] font-bold text-slate-400">MAR</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-emerald-500/80 hover:bg-emerald-500 rounded-t-xl transition-all" style={{ height: '65%' }}></div>
              <span className="text-[10px] font-bold text-slate-400">APR</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-emerald-500/80 hover:bg-emerald-500 rounded-t-xl transition-all" style={{ height: '75%' }}></div>
              <span className="text-[10px] font-bold text-slate-400">MAY</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-emerald-500/80 hover:bg-emerald-500 rounded-t-xl transition-all" style={{ height: '85%' }}></div>
              <span className="text-[10px] font-bold text-slate-400">JUN</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-emerald-500 hover:bg-emerald-600 rounded-t-xl transition-all shadow-lg shadow-emerald-500/30" style={{ height: '95%' }}></div>
              <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400">JUL</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AnalyticsDashboard;
