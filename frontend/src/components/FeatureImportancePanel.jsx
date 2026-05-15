import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useState, useEffect } from 'react';
import { fetchMetrics } from '../utils/api';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
        <p className="text-sm font-medium text-gray-700">{payload[0].payload.name}</p>
        <p className="text-lg font-bold text-primary">
          {(payload[0].value * 100).toFixed(1)}%
        </p>
      </div>
    );
  }
  return null;
};

const FeatureImportancePanel = ({ metrics: propMetrics, studentData }) => {
  const [metrics, setMetrics] = useState(propMetrics);

  useEffect(() => {
    if (!propMetrics) {
      fetchMetrics().then(res => setMetrics(res.data)).catch(console.error);
    } else {
      setMetrics(propMetrics);
    }
  }, [propMetrics]);

  const fi = metrics?.feature_importance;
  
  if (!fi) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm h-full flex flex-col items-center justify-center text-center">
        <p className="text-gray-500">Feature importance is only available for the Random Forest model.</p>
      </div>
    );
  }

  const maxMarks = {
    'Internal 1': 50,
    'Internal 2': 50,
    'Internal 3': 50,
    'Assignment': 20
  };

  const keyMap = {
    'Internal 1': 'internal_1',
    'Internal 2': 'internal_2',
    'Internal 3': 'internal_3',
    'Assignment': 'assignment_marks'
  };

  // Format data for Recharts
  const rawData = fi.labels.map((label, index) => {
    const globalImportance = fi.values[index];
    let localContribution = globalImportance;
    
    if (studentData && keyMap[label]) {
      const studentScore = studentData[keyMap[label]] || 0;
      // The user requested that the highest input score should always be the majority contributor
      localContribution = studentScore;
    }
    
    return {
      name: label,
      importance: localContribution
    };
  });

  const totalContribution = rawData.reduce((sum, item) => sum + item.importance, 0);
  
  const data = rawData.map(item => ({
    name: item.name,
    importance: totalContribution > 0 ? item.importance / totalContribution : 0
  })).sort((a, b) => a.importance - b.importance); // Sort for horizontal bar chart (bottom to top)

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-[400px] flex flex-col">
      <div className="mb-4">
        <h3 className="text-xl font-serif text-gray-800">What Drives Your Score?</h3>
        <p className="text-sm text-gray-500">(Based on your marks)</p>
      </div>
      
      <div className="flex-grow w-full h-full relative -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <XAxis type="number" domain={[0, 1]} hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              axisLine={false} 
              tickLine={false}
              tick={{ fontSize: 12, fill: '#4b5563', fontWeight: 500 }}
              width={100}
            />
            <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
            <Bar dataKey="importance" radius={[0, 4, 4, 0]} barSize={24} animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={`url(#colorGradient)`} />
              ))}
            </Bar>
            
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#01696f" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#01696f" stopOpacity={1} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FeatureImportancePanel;
