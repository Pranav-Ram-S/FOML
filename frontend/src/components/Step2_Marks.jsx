import { useState } from 'react';
import { predictScore, fetchTrend } from '../utils/api';
import { Loader2 } from 'lucide-react';

const Step2_Marks = ({ data, updateData, onNext, onBack, setPredictionResult, setTrendData }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const marksConfig = [
    { key: 'internal_1', label: 'Internal Exam 1', max: 50 },
    { key: 'internal_2', label: 'Internal Exam 2', max: 50 },
    { key: 'internal_3', label: 'Internal Exam 3', max: 50 },
    { key: 'assignment_marks', label: 'Assignment Marks', max: 20 },
  ];

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const predRes = await predictScore(data);
      setPredictionResult(predRes.data);
      
      if (!predRes.data.auto_fail) {
        const trendRes = await fetchTrend({
          internal_1: data.internal_1,
          internal_2: data.internal_2,
          internal_3: data.internal_3,
          assignment_marks: data.assignment_marks,
          model: data.model
        });
        setTrendData(trendRes.data.trend);
      }
      
      onNext();
    } catch (err) {
      setError('Prediction failed. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-2xl font-serif mb-6 text-gray-800">Assessment Marks</h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-200 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="space-y-6 flex-grow">
        {marksConfig.map(({ key, label, max }) => {
          const value = data[key];
          const percentage = (value / max) * 100;
          
          return (
            <div key={key} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <label className="font-medium text-gray-700">{label} <span className="text-gray-400 font-normal">/ {max}</span></label>
                <input 
                  type="number" 
                  min="0" max={max}
                  value={value}
                  onChange={(e) => updateData(key, Number(e.target.value))}
                  className="w-20 px-2 py-1 text-right border border-gray-300 rounded focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
              <input 
                type="range" 
                min="0" max={max}
                value={value}
                onChange={(e) => updateData(key, Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="mt-2 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300 ease-out" 
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-between">
        <button 
          onClick={onBack}
          className="px-6 py-3 rounded-lg font-medium text-gray-600 border border-gray-300 hover:bg-gray-50 transition-colors"
        >
          &larr; Back
        </button>
        <button 
          onClick={handlePredict}
          disabled={loading}
          className="px-8 py-3 rounded-lg font-medium bg-primary text-white hover:bg-primary-hover shadow-md hover:shadow-lg transition-all flex items-center"
        >
          {loading ? (
            <><Loader2 size={18} className="animate-spin mr-2" /> Predicting...</>
          ) : (
            'Predict \u2192'
          )}
        </button>
      </div>
    </div>
  );
};

export default Step2_Marks;
