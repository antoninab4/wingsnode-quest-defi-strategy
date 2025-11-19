import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, AlertTriangle, DollarSign, TrendingUp, Wallet, Search, Brain, Lock, XCircle, Info, Calculator, ExternalLink, MessageCircle, Target, Shield, Gift, Plane, Smartphone, Ticket, Zap, BarChart3, Globe, CreditCard, Percent, Youtube, BookOpen, Video, Heart, X, HelpCircle, Loader2, ChevronRight, RefreshCcw, Coins, ArrowUpRight } from 'lucide-react';
import { RiskGauge } from './RiskGauge';
import { ProfitChart } from './ProfitChart';
import { WingsLogo } from './WingsLogo';

interface StepProps {
  onNext: () => void;
  onPrev?: () => void;
}

// --- STEP 1: INTRO ---
export const StepIntro: React.FC<StepProps> = ({ onNext }) => (
  <div className="text-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 flex flex-col items-center justify-center min-h-[60vh]">
    
    <div className="relative group cursor-default py-4">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-wings-500/20 rounded-full blur-[80px] group-hover:bg-wings-400/30 transition-all duration-1000"></div>
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-500/20 rounded-full blur-[60px] animate-pulse-slow"></div>
       
       <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 hover:scale-105 transition-transform duration-500">
         <WingsLogo className="w-full h-full drop-shadow-[0_0_30px_rgba(14,165,233,0.5)]" />
       </div>
    </div>
    
    <div className="space-y-4 max-w-3xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-display font-bold text-white glow-text leading-tight tracking-tight">
        WINGS<span className="text-wings-400">NODE</span> <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 text-4xl md:text-6xl">ACADEMY</span>
      </h1>
      
      <div className="flex items-center justify-center gap-4">
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-slate-500"></div>
        <h2 className="text-sm md:text-base text-wings-300 font-mono tracking-[0.2em] uppercase">
          DeFi Strategies & Event Hunting
        </h2>
        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-slate-500"></div>
      </div>
    </div>

    <div className="glass-panel p-1 rounded-2xl inline-block bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 shadow-2xl mx-4">
      <div className="bg-slate-950/60 rounded-xl p-6 md:p-8 max-w-2xl">
        <p className="text-lg text-slate-300 leading-relaxed font-light">
          <span className="text-wings-400 font-bold">Миссия:</span> Изучить стратегию <span className="text-white">Smart DeFi</span> (~130% APY) и научиться ловить <span className="text-yellow-400">Секретные Ивенты</span> (Launchpads, Staking & Promos).
          <br/>
          <span className="text-sm text-slate-500 mt-3 block border-t border-slate-800 pt-3">
            Внимание: Это образовательный материал. В крипте нет кнопки "Бабло", есть только математика и риск-менеджмент.
          </span>
        </p>
      </div>
    </div>
    
    <button 
      onClick={onNext}
      className="group relative px-12 py-5 bg-white text-slate-950 font-bold rounded-full text-lg transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(14,165,233,0.5)] hover:bg-wings-50 transform hover:-translate-y-1 overflow-hidden"
    >
      <span className="relative z-10 flex items-center gap-3 uppercase tracking-wider">
        Начать Квест
        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
      </span>
      <div className="absolute inset-0 bg-gradient-to-r from-wings-300 via-white to-wings-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
    </button>
  </div>
);

// --- STEP 2: CONTEXT (HOLD vs DEFI) ---
export const StepContext: React.FC<StepProps> = ({ onNext, onPrev }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex items-center gap-3 mb-6">
      <Brain className="text-wings-400" size={32} />
      <h2 className="text-3xl font-display font-bold text-white">Уровень 1: Холд или Работа?</h2>
    </div>
    
    <div className="grid md:grid-cols-2 gap-6">
      {/* Left Card */}
      <div className="glass-panel p-6 rounded-2xl border-slate-700/50 opacity-70 hover:opacity-100 transition-opacity">
        <h3 className="text-xl font-bold text-slate-400 mb-4">🥱 Обычный Холдер</h3>
        <ul className="space-y-3 text-slate-300 text-sm">
          <li className="flex gap-2"><XCircle size={16} className="text-slate-500"/> Купил монеты и просто ждет</li>
          <li className="flex gap-2"><XCircle size={16} className="text-slate-500"/> Активы лежат "мертвым грузом"</li>
          <li className="flex gap-2"><XCircle size={16} className="text-slate-500"/> Зарабатывает только если рынок растет</li>
        </ul>
      </div>

      {/* Right Card */}
      <div className="glass-panel p-6 rounded-2xl border-wings-500/50 ring-1 ring-wings-500/20 relative overflow-hidden bg-gradient-to-br from-slate-900 to-wings-900/20">
        <div className="absolute top-0 right-0 bg-wings-500 text-xs font-bold text-white px-3 py-1 rounded-bl-lg shadow-[0_0_15px_rgba(14,165,233,0.5)]">Wings Way</div>
        <h3 className="text-xl font-bold text-white mb-4">🚀 DeFi Стратег</h3>
        <ul className="space-y-3 text-slate-200 text-sm">
          <li className="flex gap-2"><CheckCircle size={16} className="text-wings-400"/> Активы работают 24/7</li>
          <li className="flex gap-2"><CheckCircle size={16} className="text-wings-400"/> Использует залог (USDT) для безопасности</li>
          <li className="flex gap-2"><CheckCircle size={16} className="text-wings-400"/> Получает % от биржи + рост монет</li>
        </ul>
      </div>
    </div>

    <div className="bg-blue-900/20 p-4 rounded-xl border-l-4 border-wings-500">
      <p className="text-slate-200 italic">
        "Мы не просто верим в рост. Мы заставляем капитал генерировать доход, даже пока мы спим. Но для этого нужно понимать механику."
      </p>
    </div>

    <div className="flex justify-between pt-8">
      <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
      <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50">Понять Механику</button>
    </div>
  </div>
);

// --- STEP 3: MECHANICS (INTERACTIVE SIMULATOR) ---
export const StepMechanics: React.FC<StepProps> = ({ onNext, onPrev }) => {
  const [simStep, setSimStep] = useState(0); // 0: Initial, 1: Deposited, 2: Borrowed, 3: Farmed
  const [loading, setLoading] = useState(false);

  const handleAction = (nextStep: number) => {
    setLoading(true);
    setTimeout(() => {
      setSimStep(nextStep);
      setLoading(false);
    }, 1200); // Simulated network delay
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-3xl font-display font-bold text-white">Механика "Умный Заем"</h2>
          <p className="text-slate-400 text-sm">Практическая симуляция стратегии WingsNode.</p>
        </div>
        {/* Portfolio Widget */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 flex gap-4 font-mono text-xs">
          <div>
            <div className="text-slate-500">Net APY</div>
            <div className={`${simStep === 3 ? 'text-green-400 animate-pulse' : 'text-slate-300'}`}>
              {simStep === 3 ? '~130%' : '0%'}
            </div>
          </div>
          <div>
            <div className="text-slate-500">TVL (USDT)</div>
            <div className="text-white">${simStep >= 1 ? '1000.00' : '0.00'}</div>
          </div>
          <div>
             <div className="text-slate-500">Debt (MNT)</div>
             <div className="text-red-400">{simStep >= 2 ? '-650.00' : '0.00'}</div>
          </div>
        </div>
      </div>
      
      {/* Trading Terminal Interface */}
      <div className="glass-panel rounded-xl overflow-hidden border-wings-500/20 flex flex-col md:flex-row min-h-[400px]">
        
        {/* Left Sidebar: Progress */}
        <div className="w-full md:w-1/3 bg-slate-900/80 p-6 border-b md:border-b-0 md:border-r border-slate-800">
          <div className="space-y-6">
            <div className={`relative pl-6 transition-all duration-500 ${simStep >= 1 ? 'opacity-50' : 'opacity-100'}`}>
              <div className={`absolute left-0 top-1 w-3 h-3 rounded-full ${simStep >= 1 ? 'bg-green-500' : 'bg-wings-500 animate-ping'}`}></div>
              <div className="absolute left-1.5 top-4 w-0.5 h-full bg-slate-800 -z-10"></div>
              <h4 className="font-bold text-white">1. Фундамент</h4>
              <p className="text-xs text-slate-400 mt-1">Депозит USDT как залог. Это база безопасности.</p>
            </div>

            <div className={`relative pl-6 transition-all duration-500 ${simStep < 1 ? 'opacity-30' : simStep >= 2 ? 'opacity-50' : 'opacity-100'}`}>
              <div className={`absolute left-0 top-1 w-3 h-3 rounded-full ${simStep >= 2 ? 'bg-green-500' : simStep === 1 ? 'bg-wings-500 animate-ping' : 'bg-slate-700'}`}></div>
              <div className="absolute left-1.5 top-4 w-0.5 h-full bg-slate-800 -z-10"></div>
              <h4 className="font-bold text-white">2. Рычаг</h4>
              <p className="text-xs text-slate-400 mt-1">Занимаем MNT под залог USDT. Мы не тратим свои деньги.</p>
            </div>

            <div className={`relative pl-6 transition-all duration-500 ${simStep < 2 ? 'opacity-30' : simStep >= 3 ? 'opacity-100' : 'opacity-100'}`}>
               <div className={`absolute left-0 top-1 w-3 h-3 rounded-full ${simStep === 3 ? 'bg-green-500 animate-pulse' : simStep === 2 ? 'bg-wings-500 animate-ping' : 'bg-slate-700'}`}></div>
              <h4 className="font-bold text-white">3. Фарминг</h4>
              <p className="text-xs text-slate-400 mt-1">Отправляем MNT в пул. Получаем награды.</p>
            </div>
          </div>
        </div>

        {/* Right Area: Action & Feedback */}
        <div className="flex-1 p-6 relative flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900">
           
           {/* Background Grid Animation */}
           <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

           {loading ? (
             <div className="flex flex-col items-center gap-3 animate-in fade-in">
                <Loader2 className="animate-spin text-wings-400" size={48} />
                <span className="text-wings-400 font-mono text-sm">Processing Transaction...</span>
             </div>
           ) : (
             <>
               {simStep === 0 && (
                 <div className="text-center space-y-4 animate-in zoom-in duration-300">
                    <Lock size={64} className="mx-auto text-slate-700 mb-4" />
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 mb-4">
                       <div className="text-sm text-slate-400 mb-1">Wallet Balance</div>
                       <div className="text-2xl font-bold text-white">1,000 USDT</div>
                    </div>
                    <button 
                      onClick={() => handleAction(1)}
                      className="px-8 py-3 bg-wings-600 hover:bg-wings-500 text-white font-bold rounded-lg shadow-lg shadow-wings-900/20 transition-all hover:scale-105 flex items-center gap-2 mx-auto"
                    >
                      <Wallet size={18} /> Deposit Collateral
                    </button>
                 </div>
               )}

               {simStep === 1 && (
                 <div className="text-center space-y-4 animate-in zoom-in duration-300">
                    <div className="flex gap-8 items-center justify-center mb-6">
                       <div className="text-center opacity-50">
                          <Lock size={48} className="mx-auto text-green-500 mb-2" />
                          <div className="text-xs">Collateral</div>
                          <div className="font-bold text-green-400">1000 USDT</div>
                       </div>
                       <ArrowRight size={24} className="text-slate-600" />
                       <div className="text-center">
                          <Coins size={48} className="mx-auto text-wings-400 mb-2" />
                          <div className="text-xs">Borrow Limit</div>
                          <div className="font-bold text-white">~750 USDT</div>
                       </div>
                    </div>
                    <button 
                      onClick={() => handleAction(2)}
                      className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg shadow-lg shadow-purple-900/20 transition-all hover:scale-105 flex items-center gap-2 mx-auto"
                    >
                      <RefreshCcw size={18} /> Borrow MNT
                    </button>
                 </div>
               )}

               {simStep === 2 && (
                  <div className="text-center space-y-4 animate-in zoom-in duration-300">
                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 max-w-xs mx-auto mb-4">
                       <div className="flex justify-between items-center mb-2">
                          <span className="text-slate-400 text-xs">Available to Farm</span>
                          <span className="text-white font-bold">650 MNT</span>
                       </div>
                       <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full w-full bg-wings-500 animate-pulse"></div>
                       </div>
                    </div>
                    <button 
                      onClick={() => handleAction(3)}
                      className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg shadow-lg shadow-green-900/20 transition-all hover:scale-105 flex items-center gap-2 mx-auto"
                    >
                      <TrendingUp size={18} /> Stake & Earn 130%
                    </button>
                 </div>
               )}

               {simStep === 3 && (
                  <div className="text-center space-y-4 animate-in zoom-in duration-300">
                    <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2 border border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                       <CheckCircle size={48} className="text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Strategy Active!</h3>
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">
                      Поздравляем! Твои активы теперь генерируют пассивный доход. Долг гасится наградами.
                    </p>
                    <div className="flex gap-2 justify-center mt-4">
                       <button onClick={() => setSimStep(0)} className="text-xs text-slate-500 hover:text-white underline">Сбросить симуляцию</button>
                    </div>
                 </div>
               )}
             </>
           )}
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        <button 
          onClick={onNext} 
          disabled={simStep !== 3}
          className={`px-8 py-3 rounded-lg font-bold shadow-lg transition-all flex items-center gap-2 ${simStep === 3 ? 'bg-wings-600 text-white hover:bg-wings-500 shadow-wings-900/50' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
        >
          А где подвох? {simStep === 3 && <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
};

// --- STEP 4: OPPORTUNITY SCANNER ---
export const StepOpportunityScanner: React.FC<StepProps> = ({ onNext, onPrev }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex items-center gap-3 mb-2">
      <Search className="text-yellow-400" size={32} />
      <h2 className="text-3xl font-display font-bold text-white">Уровень 3: Охота за Гемами</h2>
    </div>
    
    <div className="bg-yellow-900/20 border border-yellow-600/30 p-4 rounded-xl flex gap-3">
      <Info className="text-yellow-500 flex-shrink-0 mt-1" />
      <div>
        <p className="text-yellow-200 text-sm mb-1">
          <span className="font-bold">Суровая правда:</span> Вечных схем не бывает. Пулы закрываются, доходность падает.
        </p>
        <p className="text-yellow-200/70 text-xs">Профи постоянно ищет новые возможности (Launchpads, Турниры).</p>
      </div>
    </div>

    <p className="text-slate-300">
      Радар WingsNodeTeam обнаружил <span className="text-green-400 font-bold animate-pulse">2 ГЛАВНЫХ СИГНАЛА</span> прямо сейчас:
    </p>

    <div className="grid gap-4">
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl border border-wings-500/50 hover:border-wings-400 transition-all cursor-pointer shadow-[0_0_15px_rgba(14,165,233,0.1)] group" onClick={onNext}>
         <div className="bg-wings-900 p-3 rounded-full text-wings-400 font-bold border border-wings-500/30 group-hover:scale-110 transition-transform">
            <Target size={24} />
         </div>
         <div className="flex-1">
           <div className="flex justify-between items-center">
              <h4 className="font-bold text-white text-lg group-hover:text-wings-400 transition-colors">MON Launchpad (MEXC)</h4>
              <span className="bg-green-500 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded">NEW</span>
           </div>
           <p className="text-sm text-slate-400">Покупка токенов до листинга. Скидка до 60%.</p>
         </div>
         <ArrowRight className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
      </div>
      
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl border border-purple-500/50 hover:border-purple-400 transition-all cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.1)] group" onClick={onNext}>
         <div className="bg-purple-900 p-3 rounded-full text-purple-400 font-bold border border-purple-500/30 group-hover:scale-110 transition-transform">
            <Shield size={24} />
         </div>
         <div className="flex-1">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-white text-lg group-hover:text-purple-400 transition-colors">Winter Tournament</h4>
              <span className="bg-purple-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">HOT</span>
           </div>
           <p className="text-sm text-slate-400">Трейдинг со страховкой убытков + Розыгрыш Мальдив.</p>
         </div>
         <ArrowRight className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
      </div>
    </div>

    <div className="flex justify-between pt-6">
      <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
      <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50 animate-pulse">Открыть Радар</button>
    </div>
  </div>
);

// --- STEP 5: LAUNCHPAD ---
export const StepLaunchpad: React.FC<StepProps> = ({ onNext, onPrev }) => {
  const [invest, setInvest] = useState(100);
  
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-2">
        <Target className="text-wings-400" size={32} />
        <h2 className="text-3xl font-display font-bold text-white">Секрет #1: MON Launchpad</h2>
      </div>

      <div className="bg-gradient-to-r from-slate-900 to-wings-900/20 p-5 rounded-xl border border-wings-500/30">
        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <Ticket className="text-yellow-400" /> Суть Ивента
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          Биржа MEXC дает возможность купить токен <b>MON</b> по <span className="text-green-400 font-bold">0.02 USDT</span> еще до выхода на рынок.
          <br/>
          Рыночная цена обычно в разы выше. Это называется "Launchpad" (Пусковая площадка).
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-950/50 p-2 rounded border border-slate-800">
             <span className="text-slate-500">Цена для новичков:</span> <br/>
             <span className="text-green-400 font-bold text-base">0.02 USDT</span> (-60%)
          </div>
          <div className="bg-slate-950/50 p-2 rounded border border-slate-800">
             <span className="text-slate-500">Период:</span> <br/>
             <span className="text-white font-bold text-base">12-24 Ноября</span>
          </div>
        </div>
        
        <a href="https://www.mexc.com/ru-RU/acquisition/custom-sign-up?shareCode=mexc-1JbKq" target="_blank" rel="noreferrer" className="mt-4 block text-center bg-wings-600 hover:bg-wings-500 text-white py-3 rounded-lg font-bold transition-colors">
           Регистрация в MON Launchpad
        </a>
      </div>

      {/* ROI Calculator */}
      <div className="glass-panel p-5 rounded-xl">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">🧮 Калькулятор Иксов</h3>
        <div className="mb-4">
           <label className="text-xs text-slate-400">Ваша инвестиция: <span className="text-white font-bold">${invest}</span></label>
           <input 
             type="range" 
             min="50" max="2000" step="50"
             value={invest} 
             onChange={(e) => setInvest(Number(e.target.value))}
             className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-wings-500 mt-2"
           />
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
           <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
              <div className="text-slate-500 text-xs mb-1">Если 5x</div>
              <div className="text-green-400 font-bold text-lg">${invest * 5}</div>
           </div>
           <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 ring-1 ring-wings-500/50">
              <div className="text-wings-400 text-xs mb-1 font-bold">Если 10x (Реально)</div>
              <div className="text-white font-bold text-lg">${invest * 10}</div>
           </div>
           <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
              <div className="text-slate-500 text-xs mb-1">Если 50x (Мечта)</div>
              <div className="text-yellow-400 font-bold text-lg">${invest * 50}</div>
           </div>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50">Следующий секрет</button>
      </div>
    </div>
  );
};

// --- STEP 6: FUTURES TOURNAMENT ---
export const StepFutures: React.FC<StepProps> = ({ onNext, onPrev }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
     <div className="flex items-center gap-3 mb-2">
        <Shield className="text-purple-400" size={32} />
        <h2 className="text-3xl font-display font-bold text-white">Секрет #2: Песочница</h2>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-br from-purple-900/40 to-slate-900 p-6 rounded-xl border border-purple-500/30">
        <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg">WINTER JOURNEY</div>
        
        <h3 className="text-xl font-bold text-white mb-3">Турнир для Новичков</h3>
        <p className="text-slate-300 text-sm mb-4">
          Обычно фьючерсы — это риск. Но в этом ивенте MEXC дает <span className="text-green-400 font-bold">страховку</span> (Кэшбэк) на первые убытки.
        </p>

        <div className="grid gap-3">
          <div className="flex items-center gap-3 bg-slate-950/60 p-3 rounded-lg border border-purple-500/20">
             <Shield className="text-green-400 shrink-0" size={24} />
             <div>
               <h4 className="font-bold text-white text-sm">Safety Net (5-50 USDT)</h4>
               <p className="text-xs text-slate-400">Первые 500 участников получают возврат убытков. Идеально для обучения.</p>
             </div>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-950/60 p-3 rounded-lg border border-yellow-500/20">
             <Gift className="text-yellow-400 shrink-0" size={24} />
             <div>
               <h4 className="font-bold text-white text-sm">Призовой Фонд</h4>
               <div className="flex gap-2 mt-1 text-xs text-slate-300">
                  <span className="flex items-center gap-1"><Plane size={12}/> Мальдивы</span>
                  <span className="flex items-center gap-1"><Smartphone size={12}/> iPhone 17 Pro</span>
               </div>
             </div>
          </div>
        </div>
        
        <a href="https://www.mexc.com/ru-RU/acquisition/custom-sign-up?shareCode=mexc-1JbKq" target="_blank" rel="noreferrer" className="mt-4 block text-center bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-lg font-bold transition-colors">
           Вступить в Турнир
        </a>
      </div>

      <div className="bg-slate-900 p-4 rounded-xl border-l-4 border-wings-500">
         <p className="text-sm text-slate-300 italic">
           "Мы используем такие ивенты не ради айфона, а чтобы бесплатно протестировать стратегии с подстраховкой биржи."
         </p>
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50">Проверить Радар</button>
      </div>
  </div>
);

// --- STEP 7: EVENT RADAR (All other promos) with COUNTDOWN ---
const Countdown: React.FC<{hours: number}> = ({ hours }) => {
  const [timeLeft, setTimeLeft] = useState(hours * 3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const h = Math.floor(timeLeft / 3600);
  const m = Math.floor((timeLeft % 3600) / 60);
  const s = timeLeft % 60;

  return (
    <span className="font-mono text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded ml-2">
      {h.toString().padStart(2,'0')}:{m.toString().padStart(2,'0')}:{s.toString().padStart(2,'0')}
    </span>
  );
};

export const StepEventRadar: React.FC<StepProps> = ({ onNext, onPrev }) => {
  const signals = [
    {
      title: "XT Staking",
      profit: "666% APY",
      type: "High Yield Alert",
      desc: "Только для новичков. Стейкинг USDC на 4 дня.",
      link: "https://www.xt.com/en/accounts/register?ref=8YZ3F2",
      color: "red", 
      icon: <Percent className="text-red-400" />,
      time: 48 // hours left
    },
    {
      title: "OKX Dex Promo",
      profit: "400k USDC Pool",
      type: "Trading",
      desc: "Турнир на OKX Dex. Соревнуйся за PnL.",
      link: "https://web3.okx.com/ul/HbLPmz0?ref=BOUNTY",
      color: "blue",
      icon: <BarChart3 className="text-blue-400" />,
      time: 72
    },
    {
      title: "WEEX Promo",
      profit: "+$40 Bonus",
      type: "Easy Start",
      desc: "Депозит $100 + Оборот. Всего 1000 мест.",
      link: "https://wexacsh.click/ru/events/promo/spot-zkp?vipCode=vljw&qrType=activity",
      color: "green",
      icon: <Zap className="text-green-400" />,
      time: 24
    },
    {
      title: "Gate CandyDrop",
      profit: "DIAM Tokens",
      type: "Spot Volume",
      desc: "Торговый объем на споте. Дедлайн 27.11.",
      link: "https://www.gate.com/ru/candy-drop/detail/DIAM-194?ref=BABNXA0M",
      color: "purple",
      icon: <Gift className="text-purple-400" />,
      time: 5
    },
    {
      title: "MEXC B3TR Party",
      profit: "+$30 Bonus",
      type: "Easy Money",
      desc: "Депозит $100 + Торговля. Пул 12.5M VTHO.",
      link: "https://www.mexc.com/campaigns/B3TR-Party?inviteCode=1PSWk",
      color: "green",
      icon: <Gift className="text-green-400" />,
      time: 12
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex items-center gap-3 mb-2">
        <Globe className="text-wings-400" size={32} />
        <h2 className="text-3xl font-display font-bold text-white">Радар Активностей</h2>
      </div>
      <p className="text-slate-400">
        WingsNode отслеживает лучшие предложения на рынке. <br/>
        <span className="text-white font-bold">Зеленые</span> — легкие деньги. <span className="text-red-400 font-bold">Красные</span> — сверхвысокая доходность.
      </p>

      <div className="grid gap-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
        {signals.map((signal, idx) => (
          <div key={idx} className={`p-4 rounded-xl border bg-slate-900/80 flex items-center gap-4 transition-all hover:scale-[1.02] ${
             signal.color === 'red' ? 'border-red-500/50 shadow-[0_0_15px_rgba(220,38,38,0.2)]' : 
             signal.color === 'green' ? 'border-green-500/30' : 
             'border-slate-700'
          }`}>
             <div className={`p-3 rounded-full ${
               signal.color === 'red' ? 'bg-red-900/30 border border-red-500/30' : 'bg-slate-800 border border-slate-700'
             }`}>
                {signal.icon}
             </div>
             <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                   <div className="flex items-center">
                      <h3 className="font-bold text-white">{signal.title}</h3>
                      <Countdown hours={signal.time} />
                   </div>
                   <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      signal.color === 'red' ? 'bg-red-500 text-white animate-pulse' : 
                      'bg-slate-700 text-slate-300'
                   }`}>{signal.profit}</span>
                </div>
                <div className="text-xs text-wings-400 font-bold mb-0.5">{signal.type}</div>
                <p className="text-xs text-slate-400">{signal.desc}</p>
             </div>
             <a href={signal.link} target="_blank" rel="noreferrer" className="p-2 bg-slate-800 hover:bg-wings-600 rounded-lg text-slate-400 hover:text-white transition-colors">
                <ArrowUpRight size={20} />
             </a>
          </div>
        ))}
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50">К Рискам</button>
      </div>
    </div>
  );
};


// --- STEP 8: RISK ---
export const StepRisk: React.FC<StepProps> = ({ onNext, onPrev }) => {
  const [ltvDemo, setLtvDemo] = useState(50);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-3xl font-display font-bold text-red-400 flex items-center gap-3">
        <AlertTriangle /> Зона Риска: Ликвидация
      </h2>
      <p className="text-slate-300 text-lg">
        Прежде чем лезть в турниры и пулы, выучи одно правило. Единственное, что может обнулить твой счет — это <span className="font-bold text-white">Ликвидация</span>. 
      </p>
      
      <div className="glass-panel p-6 rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 border-red-900/30">
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-bold text-white">Симулятор LTV (Loan-to-Value)</h3>
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Ваша настройка</span>
            <span className="text-xl font-mono text-wings-400">{ltvDemo}%</span>
          </div>
        </div>

        <p className="text-sm text-slate-400 mb-6">
          Мы держали LTV на уровне <span className="text-green-400 font-bold">50-55%</span>. 
          Это "подушка безопасности". Если рынок упадет, нас не смоет.
          <br/>
          <span className="text-red-400 mt-2 block">Попробуй выкрутить LTV на максимум (вправо) и посмотри, что случится.</span>
        </p>
        
        <input 
          type="range" 
          min="0" 
          max="95" 
          value={ltvDemo} 
          onChange={(e) => setLtvDemo(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-wings-500 hover:accent-wings-400"
        />
        
        <RiskGauge ltv={ltvDemo} />
      </div>

      <div className="flex justify-between pt-6">
        <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50">К Симулятору Прибыли</button>
      </div>
    </div>
  );
};

// --- STEP 9: SIMULATOR (Profit) ---
export const StepSimulator: React.FC<StepProps> = ({ onNext, onPrev }) => {
  const [deposit, setDeposit] = useState(2000);
  
  // Logic based on 1.6% weekly yield mentioned in the case study
  const weeklyYieldPercent = 0.016; 
  const weeklyProfit = deposit * weeklyYieldPercent;
  
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-4">
        <Calculator className="text-wings-400" size={32} />
        <h2 className="text-3xl font-display font-bold text-white">Калькулятор DeFi Стратегии</h2>
      </div>
      
      <div className="glass-panel p-6 rounded-xl border-wings-500/30">
        <label className="block text-sm text-slate-400 mb-2">Ваш начальный капитал (USDT)</label>
        <div className="flex items-center gap-4 mb-6">
           <div className="relative flex-1">
             <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
             <input 
               type="number" 
               value={deposit}
               onChange={(e) => setDeposit(Number(e.target.value))}
               className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-3 focus:border-wings-500 focus:ring-1 focus:ring-wings-500 outline-none font-mono text-lg"
             />
           </div>
           <span className="text-slate-500 font-bold">USDT</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800">
             <span className="text-xs text-slate-400 block mb-1">Доход за неделю</span>
             <span className="text-xl font-bold text-green-400">~${weeklyProfit.toFixed(2)}</span>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800">
             <span className="text-xs text-slate-400 block mb-1">APY (Годовых)</span>
             <span className="text-xl font-bold text-wings-400">~130%</span>
          </div>
        </div>

        <ProfitChart weeklyProfit={weeklyProfit} />
      </div>

      <div className="flex justify-between pt-6">
        <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50">Арсенал Трейдера</button>
      </div>
    </div>
  );
};

// --- STEP 10: ARSENAL (Exchange Hub) ---
export const StepArsenal: React.FC<StepProps> = ({ onNext, onPrev }) => {
  const exchanges = [
    { name: "Bybit", link: "https://www.bybit.com/ru-RU/invite/?ref=DOOLK", desc: "База для DeFi стратегий", color: "bg-yellow-500" },
    { name: "MEXC", link: "https://www.mexc.com/ru-RU/acquisition/custom-sign-up?shareCode=mexc-1JbKq", desc: "Launchpads & Турниры", color: "bg-green-500" },
    { name: "Bitget", link: "https://www.bitget.cloud/ru/referral/register?clacCode=M53FPUP5&from=%2Fru%2Fevents%2Freferral&source=events", desc: "Копитрейдинг", color: "bg-cyan-500" },
    { name: "BingX", link: "https://bingx.com/en/invite/ICKIYA", desc: "Forex & Crypto", color: "bg-blue-600" },
    { name: "Binance", link: "https://www.binance.com/ru/activity/referral/offers/claim?ref=CPA_00LY1173Q0&utm_source=tg-game", desc: "Мировой Лидер", color: "bg-yellow-400" }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex items-center gap-3 mb-2">
        <CreditCard className="text-wings-400" size={32} />
        <h2 className="text-3xl font-display font-bold text-white">Арсенал Трейдера</h2>
      </div>
      <p className="text-slate-300">
        Чтобы использовать все возможности (Launchpads, Промо, Стейкинг), тебе нужны аккаунты на основных биржах.
        <br/> <span className="text-xs text-slate-500">Используй наши ссылки для получения бонусов и поддержки команды.</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {exchanges.map((ex, idx) => (
            <a 
              key={idx}
              href={ex.link}
              target="_blank" 
              rel="noreferrer"
              className="group bg-slate-900 p-4 rounded-xl border border-slate-800 hover:border-wings-500 transition-all hover:-translate-y-1 relative overflow-hidden"
            >
               <div className={`absolute top-0 left-0 w-1 h-full ${ex.color}`}></div>
               <div className="flex justify-between items-center">
                  <div>
                     <h3 className="font-bold text-white text-lg">{ex.name}</h3>
                     <p className="text-xs text-slate-400">{ex.desc}</p>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="bg-slate-800 px-2 py-1 rounded text-[10px] text-wings-400 border border-wings-500/20">Verified</div>
                     <ExternalLink size={18} className="text-slate-500 group-hover:text-white transition-colors" />
                  </div>
               </div>
            </a>
         ))}
      </div>

      <div className="flex justify-between pt-6">
        <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        <button onClick={onNext} className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50">Проверить Знания</button>
      </div>
    </div>
  );
};

// --- STEP 11: ADVANCED QUIZ ---
export const StepQuiz: React.FC<StepProps> = ({ onNext, onPrev }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const questions = [
    {
      text: "Какая роль у USDT в нашей стратегии с MNT?",
      options: [
        "Мы тратим USDT на покупку MNT",
        "USDT лежит как 'Фундамент' (Залог) для безопасности",
        "Мы отправляем USDT другу"
      ],
      correct: 1,
      explanation: "Верно! USDT — это наш залог (Collateral). Мы не тратим его, а используем как гарантию, чтобы взять MNT в долг у биржи."
    },
    {
      text: "Какой уровень LTV (Loan-to-Value) мы считаем безопасным?",
      options: [
        "90-95% (На всю котлету)",
        "50-55% (Есть запас прочности)",
        "10% (Слишком мало)"
      ],
      correct: 1,
      explanation: "Правильно. При 50-55% у нас есть большой запас на случай, если цена MNT резко вырастет. Ликвидация наступает только при 75%."
    },
    {
      text: "Что такое 'Launchpad' на примере токена MON?",
      options: [
        "Покупка токена ДО выхода на биржу со скидкой",
        "Покупка токена на хаях, чтобы прокатиться",
        "Благотворительный взнос разработчикам"
      ],
      correct: 0,
      explanation: "Именно! Launchpad дает возможность купить токены по фиксированной низкой цене (например, 0.02$) до того, как они начнут торговаться публично."
    },
    {
      text: "Почему новичку выгодно участвовать в 'Зимнем турнире' MEXC?",
      options: [
        "Там разыгрывают iPhone 17",
        "Биржа дает страховку (Кэшбэк) на первые убытки",
        "Там красивая картинка с пальмами"
      ],
      correct: 1,
      explanation: "Бинго! Главная фишка для новичка — это 'Safety Net'. Если ты уйдешь в минус, биржа вернет часть потерь (5-50 USDT). Это идеальная песочница."
    },
    {
      text: "Откуда берется прибыль в стратегии MNT Loop?",
      options: [
        "Только от роста цены MNT",
        "От наград пула ликвидности + продажи токенов CC",
        "Нам платит лично Виталик Бутерин"
      ],
      correct: 1,
      explanation: "Верно. Мы получаем токены наград от пула, продаем их и гасим долг. Разница — это наша чистая прибыль."
    },
    {
      text: "Что произойдет, если твой LTV достигнет 75%?",
      options: [
        "Биржа подарит бонус",
        "Ликвидация (Биржа продаст твой залог, чтобы покрыть долг)",
        "Ничего, просто подождем"
      ],
      correct: 1,
      explanation: "Это самый страшный сценарий. При 75% срабатывает Margin Call и Ликвидация. Ты теряешь часть своего залога USDT."
    },
    {
      text: "Существует ли в крипте кнопка 'Бабло'?",
      options: [
        "Да, нужно просто найти секретный чат",
        "Нет, есть только риск-менеджмент и поиск возможностей",
        "Да, если купить мем-коин на все деньги"
      ],
      correct: 1,
      explanation: "Золотые слова. Крипта — это работа, математика и постоянный поиск новых ивентов, как мы делали в этом квесте."
    }
  ];

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    
    setSelectedOption(idx);
    setIsAnswered(true);
    
    if (idx === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  // Calculate Badge based on score percentage
  const percentage = (score / questions.length) * 100;
  let badge = "Новичок";
  let message = "Перечитай материалы еще раз.";
  if (percentage >= 50) { badge = "Студент"; message = "Неплохо, но есть пробелы."; }
  if (percentage >= 80) { badge = "WingsNode Agent"; message = "Отличный результат! Ты готов к практике."; }
  if (percentage === 100) { badge = "DeFi Master"; message = "Идеально. Добро пожаловать в элиту."; }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6">
         <h2 className="text-3xl font-display font-bold text-white">Экзамен</h2>
         <span className="text-sm font-mono text-wings-400 bg-wings-900/30 px-3 py-1 rounded border border-wings-500/30">
           Вопрос {currentQuestion + 1}/{questions.length}
         </span>
      </div>
      
      {!showResult ? (
        <>
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full mb-6 overflow-hidden">
            <div 
              className="h-full bg-wings-500 transition-all duration-300" 
              style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
            ></div>
          </div>

          <p className="text-xl text-white font-medium mb-6 min-h-[60px] leading-relaxed">
            {questions[currentQuestion].text}
          </p>

          <div className="grid gap-3">
            {questions[currentQuestion].options.map((option, idx) => {
              let stateClass = "bg-slate-900/50 border-slate-700 text-slate-300 hover:bg-wings-900/20 hover:border-wings-500"; // Default
              
              if (isAnswered) {
                if (idx === questions[currentQuestion].correct) {
                  stateClass = "bg-green-900/30 border-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.2)]"; // Correct
                } else if (idx === selectedOption) {
                  stateClass = "bg-red-900/30 border-red-500 text-white opacity-70"; // Wrong selected
                } else {
                  stateClass = "bg-slate-900/30 border-slate-800 text-slate-500 opacity-50"; // Other disabled
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                  className={`p-5 rounded-xl border text-left transition-all font-medium flex items-center justify-between group ${stateClass}`}
                >
                  <span>{option}</span>
                  {isAnswered && idx === questions[currentQuestion].correct && <CheckCircle className="text-green-400" size={20}/>}
                  {isAnswered && idx === selectedOption && idx !== questions[currentQuestion].correct && <XCircle className="text-red-400" size={20}/>}
                </button>
              );
            })}
          </div>

          {/* Explanation Box (Shows after answer) */}
          {isAnswered && (
            <div className={`mt-6 p-4 rounded-xl border animate-in fade-in slide-in-from-bottom-2 ${
               selectedOption === questions[currentQuestion].correct 
               ? 'bg-green-900/20 border-green-500/30' 
               : 'bg-red-900/20 border-red-500/30'
            }`}>
               <div className="flex items-start gap-3">
                  {selectedOption === questions[currentQuestion].correct 
                    ? <CheckCircle className="text-green-400 mt-1 shrink-0" size={20} />
                    : <AlertTriangle className="text-red-400 mt-1 shrink-0" size={20} />
                  }
                  <div>
                    <h4 className={`font-bold text-sm mb-1 ${
                      selectedOption === questions[currentQuestion].correct ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {selectedOption === questions[currentQuestion].correct ? 'Абсолютно верно!' : 'Ошибка!'}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {questions[currentQuestion].explanation}
                    </p>
                  </div>
               </div>
               
               <button 
                 onClick={handleNextQuestion}
                 className="mt-4 w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
               >
                 {currentQuestion < questions.length - 1 ? 'Следующий вопрос' : 'Узнать Результат'} <ArrowRight size={16} />
               </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12 space-y-8 animate-in zoom-in duration-500">
           <div className="relative inline-block">
             <div className="absolute inset-0 bg-wings-500 blur-[60px] opacity-30"></div>
             <div className="text-8xl relative z-10 mb-2">
               {percentage === 100 ? "🏆" : percentage >= 80 ? "🚀" : "📚"}
             </div>
           </div>
           
           <div>
             <h3 className="text-3xl font-bold text-white mb-2">
               {score} из {questions.length}
             </h3>
             <div className="inline-block px-4 py-1 rounded-full bg-wings-900/50 border border-wings-500/50 text-wings-400 font-mono font-bold text-lg mb-4">
                Ранг: {badge}
             </div>
             <p className="text-slate-400 max-w-md mx-auto">
               {message}
             </p>
           </div>

           <div className="flex justify-center gap-4">
              {percentage < 80 && (
                <button 
                  onClick={() => {
                    setScore(0);
                    setCurrentQuestion(0);
                    setShowResult(false);
                    setIsAnswered(false);
                    setSelectedOption(null);
                  }}
                  className="px-6 py-3 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  <HelpCircle size={18}/> Попробовать снова
                </button>
              )}
              <button 
                onClick={onNext}
                className="px-8 py-3 rounded-lg bg-wings-600 text-white hover:bg-wings-500 font-bold shadow-lg shadow-wings-900/50 transition-all flex items-center gap-2"
              >
                Завершить Обучение <CheckCircle size={18} />
              </button>
           </div>
        </div>
      )}

      {!showResult && !isAnswered && (
        <div className="flex justify-start pt-6">
           <button onClick={onPrev} className="px-6 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">Назад</button>
        </div>
      )}
    </div>
  );
};

// --- STEP 12: OUTRO ---
export const StepOutro: React.FC<StepProps> = () => (
  <div className="text-center space-y-8 animate-in fade-in zoom-in duration-700 flex flex-col items-center justify-center min-h-[60vh]">
    
    <div className="relative">
      <div className="absolute inset-0 bg-wings-500 blur-[60px] opacity-20"></div>
      <WingsLogo className="w-32 h-32 md:w-48 md:h-48 relative z-10" />
    </div>

    <h1 className="text-4xl md:text-6xl font-display font-bold text-white">
      Поздравляем, <br/><span className="text-wings-400">WingsNode Agent</span>!
    </h1>
    
    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
      Курс завершен. Вступай в секретный канал, чтобы получать сигналы первыми.
    </p>

    <div className="w-full max-w-md mx-auto">
       <a 
        href="https://t.me/WingsNodeTeam" 
        target="_blank"
        rel="noreferrer"
        className="group relative flex items-center justify-center gap-3 w-full px-8 py-5 bg-[#229ED9] hover:bg-[#1e88bb] text-white rounded-2xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(34,158,217,0.3)] hover:shadow-[0_0_40px_rgba(34,158,217,0.6)] hover:-translate-y-1 overflow-hidden"
      >
        <MessageCircle size={24} className="animate-bounce" />
        <span className="relative z-10 uppercase tracking-widest">Вступить в Канал</span>
        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
      </a>
    </div>

    <div className="w-full max-w-2xl mx-auto pt-8">
       <h3 className="text-slate-400 text-sm uppercase tracking-widest mb-6 flex items-center justify-center gap-4">
         <span className="h-[1px] w-12 bg-slate-800"></span>
         Секретные Материалы
         <span className="h-[1px] w-12 bg-slate-800"></span>
       </h3>
       
       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a href="https://t.me/WingsNodeTeam_Book_bot" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-wings-500/50 hover:bg-slate-800 transition-all group">
             <BookOpen size={24} className="text-slate-400 group-hover:text-wings-400 transition-colors"/>
             <span className="text-xs font-bold text-slate-300">Knowledge Bot</span>
          </a>
          
          <a href="https://www.youtube.com/@WingsNodeTeam" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-red-500/50 hover:bg-slate-800 transition-all group">
             <Youtube size={24} className="text-slate-400 group-hover:text-red-500 transition-colors"/>
             <span className="text-xs font-bold text-slate-300">YouTube</span>
          </a>

          <a href="https://rutube.ru/channel/26028565/" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800 transition-all group">
             <Video size={24} className="text-slate-400 group-hover:text-blue-500 transition-colors"/>
             <span className="text-xs font-bold text-slate-300">RuTube</span>
          </a>

          <a href="https://boosty.to/wingsnodeteam" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-orange-500/50 hover:bg-slate-800 transition-all group">
             <Heart size={24} className="text-slate-400 group-hover:text-orange-500 transition-colors"/>
             <span className="text-xs font-bold text-slate-300">Boosty</span>
          </a>
       </div>
    </div>

    <p className="text-xs text-slate-600 mt-12">
      WingsNodeTeam © 2025-2026. Experimental Educational Quest.
    </p>
  </div>
);