import React from 'react';
import { Bell, X, CheckCircle2, AlertTriangle, Info, Calendar } from 'lucide-react';

const NotificationsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: 'July Monthly Quota Refreshed',
      message: 'Your monthly entitlement of 25 kg free rice and 10 kg wheat is now ready for pickup at FPS #1024.',
      time: '2 hours ago',
      type: 'success'
    },
    {
      id: 2,
      title: 'Low Sugar Stock Alert at FPS #1024',
      message: 'FPS #1024 reports limited sugar stock (150 kg remaining). Replenishment dispatch expected tomorrow.',
      time: 'Yesterday',
      type: 'warning'
    },
    {
      id: 3,
      title: 'OTP Authentication Alert',
      message: 'Logged in successfully via DigiRation SMS Gateway token on device Chrome-Mobile.',
      time: '3 days ago',
      type: 'info'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 animate-in zoom-in-95 duration-200">
        
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">PDS Notifications & Alerts</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 mt-4">
          {notifications.map((n) => (
            <div key={n.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
              <div className="flex justify-between items-start">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  {n.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                  {n.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                  {n.type === 'info' && <Info className="w-4 h-4 text-blue-500" />}
                  {n.title}
                </h4>
                <span className="text-[10px] text-slate-400 font-semibold">{n.time}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{n.message}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-200"
          >
            Close Notifications
          </button>
        </div>

      </div>
    </div>
  );
};

export default NotificationsModal;
