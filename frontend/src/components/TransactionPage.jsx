import React, { useState } from 'react';
import { downloadTransactionReceiptPDF } from '../utils/pdfGenerator';
import { 
  Receipt, 
  Search, 
  Filter, 
  Printer, 
  CheckCircle2, 
  ShoppingBag, 
  Store, 
  Calendar,
  FileText
} from 'lucide-react';

const TransactionsPage = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('All');

  const transactions = [
    {
      transactionId: 'TXN-PDS-2026-88129',
      rationCardNo: user?.rationCardNo || 'KL-PDS-2026-9482',
      cardCategory: 'PHH (Pink Card)',
      shopId: 'FPS-KL-1024',
      shopName: 'Fair Price Shop #1024, Marine Drive',
      claimedBy: user?.name || 'Anjali Menon',
      createdAt: '2026-07-15T10:30:00Z',
      verificationMethod: 'QR Scan',
      items: [
        { commodity: 'Rice (Free Subsidy)', quantityKg: 10, ratePerKg: 0, subtotal: 0 },
        { commodity: 'Fortified Wheat', quantityKg: 5, ratePerKg: 2, subtotal: 10 }
      ],
      totalAmount: 10.00
    },
    {
      transactionId: 'TXN-PDS-2026-77341',
      rationCardNo: user?.rationCardNo || 'KL-PDS-2026-9482',
      cardCategory: 'PHH (Pink Card)',
      shopId: 'FPS-KL-1024',
      shopName: 'Fair Price Shop #1024, Marine Drive',
      claimedBy: 'Ramesh Menon',
      createdAt: '2026-06-12T14:15:00Z',
      verificationMethod: 'Biometric OTP',
      items: [
        { commodity: 'Rice (Free Subsidy)', quantityKg: 15, ratePerKg: 0, subtotal: 0 },
        { commodity: 'Refined Sugar', quantityKg: 2, ratePerKg: 13.5, subtotal: 27.00 },
        { commodity: 'Kerosene Oil', quantityKg: 2, ratePerKg: 25, subtotal: 50.00 }
      ],
      totalAmount: 77.00
    },
    {
      transactionId: 'TXN-PDS-2026-55410',
      rationCardNo: user?.rationCardNo || 'KL-PDS-2026-9482',
      cardCategory: 'PHH (Pink Card)',
      shopId: 'FPS-KL-1088',
      shopName: 'Kochi Central FPS #1088',
      claimedBy: user?.name || 'Anjali Menon',
      createdAt: '2026-05-08T09:45:00Z',
      verificationMethod: 'QR Scan',
      items: [
        { commodity: 'Rice (Free Subsidy)', quantityKg: 25, ratePerKg: 0, subtotal: 0 },
        { commodity: 'Fortified Wheat', quantityKg: 10, ratePerKg: 2, subtotal: 20 }
      ],
      totalAmount: 20.00
    }
  ];

  const filteredTxns = transactions.filter(t => {
    const matchesSearch = t.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.shopName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.claimedBy.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <Receipt className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Ration Distribution History</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Official PDS records for Ration Card <span className="font-bold text-emerald-600 dark:text-emerald-400">{user?.rationCardNo || 'KL-PDS-2026-9482'}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search receipt ID, FPS..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        {filteredTxns.map((txn) => (
          <div 
            key={txn.transactionId}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 transition-all hover:border-emerald-500/50"
          >
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-100 dark:border-slate-700 gap-2">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-base font-extrabold text-slate-900 dark:text-white font-mono">{txn.transactionId}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
                  <Store className="w-3.5 h-3.5 text-slate-400" />
                  {txn.shopName} ({txn.shopId})
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs text-slate-500 dark:text-slate-400">Date & Time</span>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {new Date(txn.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Items Table */}
            <div className="my-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 uppercase font-bold text-[10px]">
                    <th className="py-2">Commodity</th>
                    <th className="py-2">Quantity</th>
                    <th className="py-2">Subsidized Rate</th>
                    <th className="py-2 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                  {txn.items.map((item, idx) => (
                    <tr key={idx} className="text-slate-700 dark:text-slate-300 font-semibold">
                      <td className="py-2.5 flex items-center gap-2">
                        <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
                        {item.commodity}
                      </td>
                      <td className="py-2.5">{item.quantityKg} kg</td>
                      <td className="py-2.5">₹ {item.ratePerKg} / kg</td>
                      <td className="py-2.5 text-right font-bold text-slate-900 dark:text-white">
                        ₹ {item.subtotal.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Receipt Summary Footer */}
            <div className="flex flex-col sm:flex-row justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-700 gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Claimed By: <span className="font-bold text-slate-800 dark:text-slate-200">{txn.claimedBy}</span> • Method: <span className="font-bold text-emerald-600 dark:text-emerald-400">{txn.verificationMethod}</span>
              </div>

              <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end">
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Total Bill Paid</span>
                  <p className="text-lg font-black text-emerald-700 dark:text-emerald-400">₹ {txn.totalAmount.toFixed(2)}</p>
                </div>

                <button
                  onClick={() => downloadTransactionReceiptPDF(txn)}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-700 dark:hover:text-emerald-400 font-bold transition-all text-xs border border-slate-200 dark:border-slate-600"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default TransactionsPage;
