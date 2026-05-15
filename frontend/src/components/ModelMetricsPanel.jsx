import { motion } from 'framer-motion';

const MetricBar = ({ label, value, max, inverse = false, delay = 0 }) => {
  // If inverse is true (like MAE, RMSE where lower is better), we fill the bar accordingly 
  // but let's visually represent it as "less full" is better, or "more full" is worse.
  // Actually, standard way is just showing the proportion.
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-end mb-1">
        <span className="text-xs font-medium text-gray-500 uppercase">{label}</span>
        <span className="text-sm font-bold text-gray-800">{value.toFixed(2)}</span>
      </div>
      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={`h-full rounded-full ${inverse ? 'bg-orange-400' : 'bg-primary'}`}
        />
      </div>
    </div>
  );
};

const ModelMetricsPanel = ({ metrics }) => {
  if (!metrics) return null;

  const models = [
    { id: 'random_forest', name: 'Random Forest', isBest: true },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
      {models.map((model, idx) => {
        const data = metrics[model.id] || { mae: 0, rmse: 0, r2: 0 };
        
        return (
          <motion.div 
            key={model.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className={`relative bg-white p-6 rounded-2xl border ${model.isBest ? 'border-primary shadow-md' : 'border-gray-200 shadow-sm'}`}
          >
            {model.isBest && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Best Model
              </div>
            )}
            
            <h3 className="text-xl font-serif text-gray-800 mb-6 text-center mt-2">{model.name}</h3>
            
            <div className="space-y-2">
              <MetricBar label="MAE" value={data.mae} max={10} inverse={true} delay={0.2 + idx * 0.1} />
              <MetricBar label="RMSE" value={data.rmse} max={15} inverse={true} delay={0.3 + idx * 0.1} />
              <MetricBar label="R² Score" value={data.r2} max={1} delay={0.4 + idx * 0.1} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ModelMetricsPanel;
