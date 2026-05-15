import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg dark:bg-slate-800 dark:border-slate-700">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Score Range: {payload[0].payload.bin}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">Students: <span className="font-bold text-gray-900 dark:text-white">{payload[0].value}</span></p>
      </div>
    );
  }
  return null;
};

const ScoreDistributionChart = ({ metrics }) => {
  const data = metrics?.score_distribution || [];

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-[400px] flex flex-col dark:bg-slate-800 dark:border-slate-700">
      <div className="mb-4">
        <h3 className="text-xl font-serif text-gray-800 dark:text-white">Score Distribution</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Final scores distribution across all students</p>
      </div>
      
      <div className="flex-grow w-full h-full relative -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <XAxis dataKey="bin" tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
            <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={32} animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.bin === "0-10" ? "#a13544" : "#01696f"} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ScoreDistributionChart;
