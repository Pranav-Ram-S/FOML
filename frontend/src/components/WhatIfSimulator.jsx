import { useState } from 'react';
import { simulateWhatIf } from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';

const WhatIfSimulator = ({ initialData, baseline, model }) => {
  const [whatifData, setWhatifData] = useState({
    internal_1: initialData.internal_1,
    internal_2: initialData.internal_2,
    internal_3: initialData.internal_3,
    assignment_marks: initialData.assignment_marks,
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const marksConfig = [
    { key: 'internal_1', label: 'Internal Exam 1', max: 50 },
    { key: 'internal_2', label: 'Internal Exam 2', max: 50 },
    { key: 'internal_3', label: 'Internal Exam 3', max: 50 },
    { key: 'assignment_marks', label: 'Assignment', max: 20 },
  ];

  const updateData = (key, value) => {
    setWhatifData(prev => ({ ...prev, [key]: value }));
  };

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await simulateWhatIf({
        internal_1: initialData.internal_1,
        internal_2: initialData.internal_2,
        internal_3: initialData.internal_3,
        assignment_marks: initialData.assignment_marks,
        model: model,
        whatif: whatifData
      });
      setResult(res.data);
    } catch (error) {
      console.error("Simulation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface p-6 sm:p-8 rounded-2xl border border-gray-200">
      <div className="mb-6">
        <h3 className="text-xl font-serif text-gray-800">What-If Simulator</h3>
        <p className="text-sm text-gray-500 mt-1">Adjust marks below to see how they impact the final score.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          {marksConfig.map(({ key, label, max }) => (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-medium text-gray-600 uppercase">{label}</label>
                <span className="text-xs font-bold text-gray-800">{whatifData[key]} <span className="text-gray-400 font-normal">/ {max}</span></span>
              </div>
              <input 
                type="range" 
                min="0" max={max}
                value={whatifData[key]}
                onChange={(e) => updateData(key, Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>
          ))}
          
          <button 
            onClick={handleSimulate}
            disabled={loading}
            className="w-full py-2.5 mt-4 rounded-lg font-medium bg-primary text-white hover:bg-primary-hover shadow-sm transition-all flex items-center justify-center text-sm"
          >
            {loading ? <><Loader2 size={16} className="animate-spin mr-2" /> Simulating...</> : 'Simulate \u2192'}
          </button>
        </div>

        <div className="flex items-center justify-center py-4 bg-white rounded-xl border border-gray-100 shadow-inner h-full min-h-[160px]">
          <div className="flex items-center space-x-4 px-4 w-full justify-center">
            
            {/* Baseline Bubble */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-gray-400 font-medium mb-2 uppercase tracking-wide">Current</span>
              <div className="w-20 h-20 rounded-full bg-gray-50 border-2 border-gray-200 flex items-center justify-center shadow-sm">
                <span className="text-xl font-serif text-gray-600 font-bold">{baseline.toFixed(1)}</span>
              </div>
            </div>

            <AnimatePresence>
              {result && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="flex flex-col items-center">
                    <ArrowRight className="text-gray-300" />
                    <div className={`mt-1 text-xs font-bold px-2 py-0.5 rounded-full ${parseFloat(result.delta) >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {result.delta} pts
                    </div>
                  </div>

                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex flex-col items-center"
                  >
                    <span className="text-xs text-primary font-medium mb-2 uppercase tracking-wide">What-If</span>
                    <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center shadow-md relative">
                      <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
                      <span className="text-2xl font-serif text-primary font-bold relative z-10">{result.whatif_score.toFixed(1)}</span>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {!result && (
              <div className="flex items-center text-gray-300 px-8">
                <span className="text-sm border border-dashed border-gray-300 px-4 py-2 rounded-lg bg-gray-50">Run simulation to compare</span>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIfSimulator;
