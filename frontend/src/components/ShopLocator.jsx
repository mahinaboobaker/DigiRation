import React, { useState } from 'react';
import { 
  MapPin, 
  Store, 
  Navigation, 
  Clock, 
  Phone, 
  CheckCircle2, 
  AlertTriangle,
  Search,
  ExternalLink
} from 'lucide-react';

const ShopLocator = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStockOnly, setFilterStockOnly] = useState(false);

  const shops = [
    {
      id: 'FPS-KL-1024',
      name: 'Fair Price Shop #1024 - Marine Drive',
      dealer: 'K. Sukumaran Nair',
      address: 'Shanmugham Road, Marine Drive, Ernakulam, Kochi - 682031',
      distance: '1.2 km away',
      phone: '+91 94471 20101',
      timing: '8:00 AM - 1:00 PM | 3:00 PM - 7:00 PM',
      isAssigned: true,
      stockStatus: {
        rice: 'In Stock (2.8 Tons)',
        wheat: 'In Stock (1.4 Tons)',
        sugar: 'Low Stock (150 kg)',
        kerosene: 'In Stock (300 L)'
      },
      coordinates: { lat: 9.9723, lng: 76.2784 }
    },
    {
      id: 'FPS-KL-1088',
      name: 'Kochi Central Ration Shop #1088',
      dealer: 'V. Abdul Khader',
      address: 'Near KSRTC Bus Stand, Rajaji Road, Ernakulam - 682035',
      distance: '2.8 km away',
      phone: '+91 98460 33410',
      timing: '8:30 AM - 1:30 PM | 4:00 PM - 7:30 PM',
      isAssigned: false,
      stockStatus: {
        rice: 'In Stock (4.1 Tons)',
        wheat: 'In Stock (2.0 Tons)',
        sugar: 'In Stock (600 kg)',
        kerosene: 'Out of Stock'
      },
      coordinates: { lat: 9.9765, lng: 76.2845 }
    },
    {
      id: 'FPS-KL-1142',
      name: 'Fort Kochi Heritage FPS #1142',
      dealer: 'Mary D’Souza',
      address: 'KB Jacob Road, Fort Kochi, Ernakulam - 682001',
      distance: '5.4 km away',
      phone: '+91 94950 11202',
      timing: '9:00 AM - 2:00 PM | 3:30 PM - 6:30 PM',
      isAssigned: false,
      stockStatus: {
        rice: 'In Stock (1.9 Tons)',
        wheat: 'Low Stock (200 kg)',
        sugar: 'In Stock (400 kg)',
        kerosene: 'In Stock (500 L)'
      },
      coordinates: { lat: 9.9658, lng: 76.2421 }
    }
  ];

  const filteredShops = shops.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Nearby Fair Price Shops (FPS)</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Locate nearest civil supplies ration outlets in Ernakulam District with live stock status
              </p>
            </div>
          </div>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by area or shop name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
      </div>

      {/* Google Maps Visual Embed Mockup */}
      <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 text-white relative overflow-hidden shadow-2xl h-64 flex flex-col justify-between">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#006B3F_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="relative z-10 flex justify-between items-start">
          <div className="bg-slate-800/90 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-700">
            <span className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
              <Navigation className="w-4 h-4 animate-pulse" />
              GPS Location Fixed: Ernakulam, Kerala
            </span>
          </div>

          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500 text-slate-950 uppercase tracking-wider">
            3 FPS Outlets Nearby
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2">
          {shops.map((s, idx) => (
            <div key={s.id} className="bg-slate-800/80 backdrop-blur-md p-3 rounded-xl border border-slate-700 text-xs">
              <p className="font-extrabold text-emerald-400 truncate">{s.name}</p>
              <p className="text-[10px] text-slate-300 mt-0.5">{s.distance}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Shops List */}
      <div className="space-y-4">
        {filteredShops.map((shop) => (
          <div 
            key={shop.id}
            className={`bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border transition-all duration-200 ${
              shop.isAssigned 
                ? 'border-emerald-500 ring-2 ring-emerald-500/20' 
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{shop.name}</h3>
                  {shop.isAssigned && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Your Assigned FPS
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                  <Store className="w-3.5 h-3.5 text-slate-400" />
                  Licensed Dealer: <span className="font-bold text-slate-700 dark:text-slate-300">{shop.dealer}</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  {shop.address}
                </p>
              </div>

              <div className="flex items-center space-x-3 w-full md:w-auto">
                <a
                  href={`https://maps.google.com/?q=${shop.coordinates.lat},${shop.coordinates.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md shadow-emerald-700/20 transition-all flex-1 md:flex-initial"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navigate</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Stock Badges & Timings */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400">Rice Availability</span>
                <p className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{shop.stockStatus.rice}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400">Wheat Availability</span>
                <p className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{shop.stockStatus.wheat}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400">Sugar Availability</span>
                <p className="font-bold text-amber-600 dark:text-amber-400 mt-0.5">{shop.stockStatus.sugar}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400">Operating Timings</span>
                <p className="font-bold text-slate-700 dark:text-slate-300 mt-0.5 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  {shop.timing}
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default ShopLocator;
