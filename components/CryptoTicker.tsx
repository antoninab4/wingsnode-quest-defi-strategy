import React from 'react';
import { TrendingUp, TrendingDown, Zap } from 'lucide-react';

const coins = [
  { symbol: 'MNT', price: '0.7842', change: '+5.2%', up: true },
  { symbol: 'USDT', price: '1.0002', change: '+0.01%', up: true },
  { symbol: 'ETH', price: '3240.50', change: '-1.4%', up: false },
  { symbol: 'BTC', price: '64200.10', change: '+2.1%', up: true },
  { symbol: 'TON', price: '7.45', change: '+8.4%', up: true },
  { symbol: 'SOL', price: '145.20', change: '-0.5%', up: false },
];

export const CryptoTicker: React.FC = () => {
  return (
    <div className="w-full bg-slate-950 border-b border-slate-800 h-8 flex items-center overflow-hidden relative z-30">
      <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-slate-950 to-transparent z-10"></div>
      
      <div className="flex gap-8 animate-shimmer whitespace-nowrap items-center px-4 w-full">
        {/* Gas Price */}
        <div className="flex items-center gap-1 text-xs font-mono text-slate-400 mr-4 border-r border-slate-800 pr-4">
          <Zap size={12} className="text-yellow-400" />
          <span>Gas: <span className="text-white">12 Gwei</span></span>
        </div>

        {/* Duplicate list for infinite scroll illusion */}
        {[...coins, ...coins, ...coins].map((coin, idx) => (
          <div key={idx} className="flex items-center gap-2 text-xs font-mono">
            <span className="font-bold text-slate-300">{coin.symbol}</span>
            <span className="text-white">${coin.price}</span>
            <span className={`flex items-center ${coin.up ? 'text-green-400' : 'text-red-400'}`}>
              {coin.up ? <TrendingUp size={10} className="mr-1" /> : <TrendingDown size={10} className="mr-1" />}
              {coin.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};