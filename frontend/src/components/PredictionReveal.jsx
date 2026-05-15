import { useEffect, useState } from 'react';

const PredictionReveal = ({ result }) => {
  const [displayScore, setDisplayScore] = useState(0);
  const targetScore = result.predicted_score;
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  
  useEffect(() => {
    let startTime;
    const duration = 1500;
    
    const animate = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      
      // Easing function: easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      
      setDisplayScore(targetScore * easeProgress);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [targetScore]);

  const getColorClass = () => {
    if (result.result === 'pass') return 'text-pass stroke-pass';
    if (result.result === 'at_risk') return 'text-atrisk stroke-atrisk';
    return 'text-fail stroke-fail';
  };

  const getBgClass = () => {
    if (result.result === 'pass') return 'bg-pass/10';
    if (result.result === 'at_risk') return 'bg-atrisk/10';
    return 'bg-fail/10';
  };

  const getBadgeText = () => {
    if (result.result === 'pass') return 'PASS';
    if (result.result === 'at_risk') return 'AT RISK';
    return 'FAIL';
  };

  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  return (
    <div className={`p-8 rounded-2xl border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden ${getBgClass()}`}>
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Background Ring */}
        <svg className="absolute w-full h-full rotate-[-90deg]">
          <circle 
            cx="96" cy="96" r={radius} 
            stroke="currentColor" strokeWidth="12" fill="none" 
            className="text-white/50" 
          />
          {/* Progress Ring */}
          <circle 
            cx="96" cy="96" r={radius} 
            stroke="currentColor" strokeWidth="12" fill="none" strokeLinecap="round"
            className={`${getColorClass().split(' ')[1]} transition-all duration-75`}
            style={{ 
              strokeDasharray: circumference, 
              strokeDashoffset: strokeDashoffset 
            }} 
          />
        </svg>
        
        {/* Score Text */}
        <div className={`flex flex-col items-center ${getColorClass().split(' ')[0]}`}>
          <span className="text-5xl font-serif font-bold tracking-tighter">
            {displayScore.toFixed(1)}
          </span>
          <span className="text-sm font-medium opacity-80 uppercase tracking-wider mt-1">
            Out of 100
          </span>
        </div>
      </div>
      
      <div className={`mt-6 px-6 py-2 rounded-full font-bold tracking-widest text-sm text-white ${result.result === 'pass' ? 'bg-pass' : result.result === 'at_risk' ? 'bg-atrisk' : 'bg-fail'}`}>
        {getBadgeText()}
      </div>
      
      <div className="mt-4 text-xs text-gray-500 font-medium tracking-wide uppercase">
        Predicted by: {result.model_used.replace('_', ' ')}
      </div>
    </div>
  );
};

export default PredictionReveal;
