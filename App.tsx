import React, { useState } from 'react';
import { 
  StepIntro, 
  StepContext, 
  StepMechanics, 
  StepOpportunityScanner,
  StepLaunchpad,
  StepFutures,
  StepEventRadar,
  StepRisk, 
  StepSimulator, 
  StepArsenal, 
  StepQuiz,
  StepOutro 
} from './components/Steps';
import { AiMentor } from './components/AiMentor';
import { WingsLogo } from './components/WingsLogo';
import { CryptoTicker } from './components/CryptoTicker';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(p => p + 1);
  };

  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(p => Math.max(0, p - 1));
  };

  const steps = [
    <StepIntro key="intro" onNext={nextStep} />,
    <StepContext key="context" onNext={nextStep} onPrev={prevStep} />,
    <StepMechanics key="mechanics" onNext={nextStep} onPrev={prevStep} />,
    <StepOpportunityScanner key="scanner" onNext={nextStep} onPrev={prevStep} />,
    <StepLaunchpad key="launchpad" onNext={nextStep} onPrev={prevStep} />,
    <StepFutures key="futures" onNext={nextStep} onPrev={prevStep} />,
    <StepEventRadar key="radar" onNext={nextStep} onPrev={prevStep} />,
    <StepRisk key="risk" onNext={nextStep} onPrev={prevStep} />,
    <StepSimulator key="sim" onNext={nextStep} onPrev={prevStep} />,
    <StepArsenal key="action" onNext={nextStep} onPrev={prevStep} />,
    <StepQuiz key="quiz" onNext={nextStep} onPrev={prevStep} />,
    <StepOutro key="outro" onNext={() => {}} />
  ];

  // Progress bar calculation
  const progress = ((currentStep) / (steps.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-wings-500 selection:text-white relative overflow-hidden flex flex-col">
      
      {/* Cyber Grid Background */}
      <div className="fixed inset-0 z-0 cyber-grid opacity-20 pointer-events-none"></div>
      
      {/* Ambient Glow Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
         <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-wings-900/10 rounded-full blur-[120px] animate-pulse-slow"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      </div>

      {/* Ticker Tape */}
      <CryptoTicker />

      {/* Header */}
      <header className="relative z-20 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setCurrentStep(0)}>
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-wings-500 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <WingsLogo className="w-full h-full relative z-10 drop-shadow-sm" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-wide leading-none">WingsNode<span className="text-wings-500">Team</span></span>
              <span className="text-[10px] text-slate-400 tracking-widest uppercase">Academy Alpha</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
             <div className="text-xs text-slate-500">
               Step {currentStep + 1} of {steps.length}
             </div>
             <a 
               href="https://akademywnt.netlify.app/"
               target="_blank"
               rel="noreferrer"
               className="text-sm font-bold text-slate-300 hover:text-wings-400 transition-colors border border-slate-700 hover:border-wings-500 px-4 py-2 rounded-lg bg-slate-900/50"
            >
              Академия
            </a>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-[2px] bg-slate-900 w-full">
          <div 
            className="h-full bg-gradient-to-r from-wings-400 via-wings-600 to-purple-500 transition-all duration-700 ease-out shadow-[0_0_10px_rgba(56,189,248,0.7)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-8 md:py-12 flex-grow flex flex-col items-center justify-start md:justify-center">
        <div className="w-full transition-all duration-500">
           {steps[currentStep]}
        </div>
      </main>

      {/* AI Chat Bot */}
      <AiMentor />
    </div>
  );
};

export default App;