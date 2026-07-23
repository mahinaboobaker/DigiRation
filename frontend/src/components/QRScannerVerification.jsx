import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  QrCode, 
  Scan, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  ShoppingBag, 
  Send,
  AlertTriangle,
  User,
  CreditCard
} from 'lucide-react';

const QRScannerVerification = ({ user }) => {
  const [inputCardNo, setInputCardNo] = useState(user?.rationCardNo || 'KL-PDS-2026-9482');
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState(false);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setClaimSuccess(false);

    setTimeout(() => {
      setIsScanning(false);
      if (inputCardNo.trim() === 'INVALID-999') {
        setScanResult({
          isValid: false,
          reason: 'Card blocked or flagged by Civil Supplies Officer.'
        });
      } else {
        setScanResult({
          isValid: true,
          cardNumber: inputCardNo,
          category: 'PHH (Pink Card - BPL)',
          headName: user?.name || 'Anjali Menon',
          familyCount: 4,
          district: 'Ernakulam',
          assignedShop: 'FPS-KL-1024',
          eligibleItems: [
            { name: 'Rice (Free Subsidy)', quotaKg: 15, price: 0 },
            { name: 'Fortified Wheat', quotaKg: 5, price: 2 },
            { name: 'Refined Sugar', quotaKg: 2, price: 13.5 }
          ]
        });
      }
    }, 1200);
  };

  const handleIssueRation = () => {
    setClaimSuccess(true);
    setTimeout(() => {
      setClaimSuccess(false);
      setScanResult(null);
      alert('✅ Ration issued successfully! Receipt generated.');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
            <QrCode className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">QR Code Card Verification Terminal</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Fair Price Shop (FPS) Authentication Portal - Verify Ration Card QR Seals & Issue Quota
            </p>
          </div>
        </div>

        {/* Input Controls */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <CreditCard className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Enter Ration Card Number (e.g. KL-PDS-2026-9482)"
              value={inputCardNo}
              onChange={(e) => setInputCardNo(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <button
            onClick={handleSimulateScan}
            disabled={isScanning}
            className="flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-lg shadow-emerald-700/30 transition-all text-sm"
          >
            <Scan className={`w-5 h-5 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'Verifying Card...' : 'Scan / Verify QR'}</span>
          </button>
        </div>
      </div>

      {/* Camera Scanner Simulation */}
      <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 text-center relative overflow-hidden shadow-2xl">
        <div className="max-w-xs mx-auto border-2 border-dashed border-emerald-500/60 rounded-2xl p-6 relative">
          <div className="w-full h-48 bg-slate-800/80 rounded-xl flex flex-col items-center justify-center space-y-3 relative overflow-hidden">
            
            {/* Animated Laser Line */}
            <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-300 to-emerald-500 animate-bounce"></div>

            <QRCodeSVG value={`DIGIRATION-VERIFY:${inputCardNo}`} size={120} level="M" />
            <p className="text-[10px] text-emerald-400 font-mono">LIVE OPTICAL SCANNER ACTIVE</p>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-4">
          Point device camera at Digital Ration Card QR Code or enter number above.
        </p>
      </div>

      {/* Verification Result Display */}
      {scanResult && (
        <div className="animate-in zoom-in-95 duration-200">
          {scanResult.isValid ? (
            <div className="bg-emerald-900/20 border-2 border-emerald-500 rounded-3xl p-6 text-slate-900 dark:text-white">
              <div className="flex items-center space-x-3 pb-4 border-b border-emerald-500/30">
                <div className="p-2 rounded-full bg-emerald-500 text-slate-950">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500 text-slate-950 uppercase">
                    STATUS: VALID & AUTHORIZED
                  </span>
                  <h3 className="text-xl font-black mt-1">{scanResult.headName} ({scanResult.category})</h3>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-mono">Card No: {scanResult.cardNumber}</p>
                </div>
              </div>

              <div className="my-6">
                <h4 className="text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-3">Available Monthly Entitlements</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {scanResult.eligibleItems.map((item, i) => (
                    <div key={i} className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-emerald-500/30">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.name}</p>
                      <p className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">{item.quotaKg} kg</p>
                      <p className="text-[10px] text-slate-500">Rate: ₹ {item.price}/kg</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleIssueRation}
                  disabled={claimSuccess}
                  className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold shadow-lg shadow-emerald-600/40 text-sm transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{claimSuccess ? 'Dispatching Stock...' : 'Confirm & Issue Ration'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-rose-900/20 border-2 border-rose-500 rounded-3xl p-6 text-slate-900 dark:text-white">
              <div className="flex items-center space-x-3">
                <XCircle className="w-10 h-10 text-rose-500" />
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-rose-500 text-white uppercase">
                    STATUS: INVALID / BLOCKED
                  </span>
                  <p className="text-sm font-bold text-rose-700 dark:text-rose-400 mt-1">{scanResult.reason}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default QRScannerVerification;
