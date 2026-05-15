import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg dark:bg-slate-800 dark:border-slate-700">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Student Performance</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">Actual Score: <span className="font-bold text-gray-900 dark:text-white">{payload[0].payload.actual}</span></p>
        <p className="text-xs text-gray-500 dark:text-gray-400">Predicted Score: <span className="font-bold text-primary">{payload[0].payload.predicted}</span></p>
      </div>
    );
  }
  return null;
};

const PredictionScatterPlot = ({ metrics }) => {
  const data = metrics?.scatter_plot || [];

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-[400px] flex flex-col dark:bg-slate-800 dark:border-slate-700">
      <div className="mb-4">
        <h3 className="text-xl font-serif text-gray-800 dark:text-white">Prediction vs Actual</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Test set predicted scores against actual final scores</p>
      </div>
      
      <div className="flex-grow w-full h-full relative -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-slate-700" />
            <XAxis type="number" dataKey="actual" name="Actual Score" domain={[0, 100]} tick={{ fontSize: 12, fill: '#888' }} />
            <YAxis type="number" dataKey="predicted" name="Predicted Score" domain={[0, 100]} tick={{ fontSize: 12, fill: '#888' }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
            <Scatter data={data} fill="#01696f" fillOpacity={0.6} />
            <ReferenceLine segment={[{x:0, y:0}, {x:100, y:100}]} stroke="#a13544" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Perfect Prediction', fill: '#a13544', fontSize: 10 }} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PredictionScatterPlot;
