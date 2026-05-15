import AutoFailBanner from './AutoFailBanner';
import PredictionReveal from './PredictionReveal';
import ConfidenceInterval from './ConfidenceInterval';
import ScoreTrendChart from './ScoreTrendChart';
import WhatIfSimulator from './WhatIfSimulator';
import FeatureImportancePanel from './FeatureImportancePanel';

const Step3_Prediction = ({ data, result, trend, onReset }) => {
  if (!result) return null;

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif text-gray-800">Prediction Results</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
          {data.name} ({data.id})
        </span>
      </div>

      <div className="space-y-6 flex-grow">
        {result.auto_fail ? (
          <AutoFailBanner attendancePct={result.attendance_pct} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <PredictionReveal result={result} />
              <ConfidenceInterval 
                lower={result.confidence_lower} 
                upper={result.confidence_upper} 
                predicted={result.predicted_score} 
              />
            </div>
            <div className="space-y-6">
              <ScoreTrendChart trend={trend} />
            </div>
          </div>
        )}
        
        {!result.auto_fail && (
          <>
            <div className="flex flex-col gap-8 mt-8 pt-8 border-t border-gray-100">
              <WhatIfSimulator initialData={data} baseline={result.predicted_score} model={data.model} />
              <FeatureImportancePanel studentData={data} />
            </div>
          </>
        )}
      </div>

      <div className="mt-10 flex justify-center border-t border-gray-100 pt-6">
        <button 
          onClick={onReset}
          className="px-8 py-3 rounded-lg font-medium text-gray-700 bg-white border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-sm transition-all"
        >
          &larr; Try Another Student
        </button>
      </div>
    </div>
  );
};

export default Step3_Prediction;
