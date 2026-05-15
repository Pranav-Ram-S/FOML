import { useState, useEffect } from 'react';
import { fetchMetrics } from '../utils/api';
import ModelMetricsPanel from '../components/ModelMetricsPanel';
import PredictionScatterPlot from '../components/PredictionScatterPlot';
import ScoreDistributionChart from '../components/ScoreDistributionChart';

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        const response = await fetchMetrics();
        setMetrics(response.data);
      } catch (err) {
        setError('Failed to load metrics. Is the backend server running?');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadMetrics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
        <div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200 shadow-sm max-w-md w-full text-center">
          <p className="font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <div>
        <h1 className="text-4xl text-primary font-serif mb-2">Model Dashboard</h1>
        <p className="text-gray-500">Analytics, performance metrics, and feature insights.</p>
      </div>

      <section>
        <div className="flex items-center space-x-4 mb-6">
          <h2 className="text-2xl font-serif text-gray-800">Model Performance</h2>
          <div className="h-px bg-gray-200 flex-grow"></div>
        </div>
        <ModelMetricsPanel metrics={metrics} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <PredictionScatterPlot metrics={metrics} />
        <ScoreDistributionChart metrics={metrics} />
      </div>

      <section className="mt-8">
        <div className="flex items-center space-x-4 mb-6">
          <h2 className="text-2xl font-serif text-gray-800">Dataset Overview</h2>
          <div className="h-px bg-gray-200 flex-grow"></div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 uppercase tracking-wider mb-1 dark:text-gray-400">Total Students</span>
              <span className="text-3xl font-serif text-gray-800 font-bold dark:text-white">2,000</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 uppercase tracking-wider mb-1 dark:text-gray-400">Auto-Fail Count</span>
              <div className="flex items-end justify-center md:justify-start">
                <span className="text-3xl font-serif text-autofail font-bold mr-2">412</span>
                <span className="text-sm text-gray-400 mb-1">(20.6%)</span>
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 uppercase tracking-wider mb-1 dark:text-gray-400">Mean Final Score</span>
              <div className="flex items-end justify-center md:justify-start">
                <span className="text-3xl font-serif text-primary font-bold mr-2">71.3</span>
                <span className="text-sm text-gray-400 mb-1">/ 100</span>
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 uppercase tracking-wider mb-1 dark:text-gray-400">Est. Pass Rate</span>
              <span className="text-3xl font-serif text-pass font-bold">~ 62%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
