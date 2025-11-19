import React from 'react';

interface RiskGaugeProps {
  ltv: number;
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({ ltv }) => {
  // LTV usually 0 to 100
  // Safe: < 60, Warning: 60-75, Danger: > 75
  
  let statusColor = 'bg-green-500';
  let statusText = 'Safe Zone';
  
  if (ltv > 60 && ltv <= 75) {
    statusColor = 'bg-yellow-500';
    statusText = 'Caution';
  } else if (ltv > 75) {
    statusColor = 'bg-red-600';
    statusText = 'Liquidation Risk!';
  }

  return (
    <div className="w-full p-4 glass-panel rounded-xl mt-4">
      <h3 className="text-lg font-display font-bold mb-2">Индикатор Риска (LTV)</h3>
      <div className="relative h-6 w-full bg-gray-700 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ease-out ${statusColor}`}
          style={{ width: `${Math.min(ltv, 100)}%` }}
        ></div>
        {/* Markers */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-white/50 left-[75%]"></div>
        <div className="absolute top-0 bottom-0 w-0.5 bg-white/30 left-[50%]"></div>
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>0%</span>
        <span className="text-green-400">Target: 50-55%</span>
        <span className="text-red-400">Max: 75%</span>
        <span>100%</span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-2xl font-bold">{ltv.toFixed(1)}%</span>
        <span className={`px-2 py-1 rounded text-xs font-bold ${statusColor} text-white uppercase`}>
          {statusText}
        </span>
      </div>
      <p className="text-xs text-gray-400 mt-2">
        LTV (Loan-to-Value) - отношение вашего займа к вашему залогу. Если цена MNT вырастет, LTV вырастет. Если LTV достигнет 75%, биржа принудительно продаст ваш залог.
      </p>
    </div>
  );
};