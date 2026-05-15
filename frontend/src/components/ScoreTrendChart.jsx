import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts';

const CustomDot = (props) => {
  const { cx, cy, payload } = props;
  
  if (payload.label === 'Predicted Final') {
    return (
      <g>
        <circle cx={cx} cy={cy} r={8} fill="#01696f" className="animate-pulse" />
        <circle cx={cx} cy={cy} r={4} fill="#ffffff" />
      </g>
    );
  }
  
  return <circle cx={cx} cy={cy} r={4} fill="#01696f" stroke="#ffffff" strokeWidth={2} />;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</p>
        <p className="text-lg font-bold text-primary">
          {payload[0].value.toFixed(1)} <span className="text-sm font-normal text-gray-500">/ 100</span>
        </p>
      </div>
    );
  }
  return null;
};

const ScoreTrendChart = ({ trend }) => {
  if (!trend) return null;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full flex flex-col">
      <h4 className="font-serif text-lg text-gray-800 mb-6">Score Trend Across Assessments</h4>
      
      <div className="flex-grow min-h-[250px] w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="label" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#888' }} 
              dy={10}
            />
            <YAxis 
              domain={[0, 100]} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#888' }} 
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={50} stroke="#ef4444" strokeDasharray="4 4" label={{ position: 'insideTopLeft', value: 'Pass Mark', fill: '#ef4444', fontSize: 10 }} />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#01696f" 
              strokeWidth={3}
              activeDot={{ r: 6 }}
              dot={<CustomDot />}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ScoreTrendChart;
