import { XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const AutoFailBanner = ({ attendancePct }) => {
  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
      className="bg-autofail text-white p-8 rounded-2xl shadow-lg border border-red-900 text-center relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="bg-white/20 p-4 rounded-full mb-4">
          <XCircle size={64} className="text-white" />
        </div>
        
        <h3 className="text-3xl font-bold tracking-tight mb-2 uppercase">Auto Fail</h3>
        
        <div className="bg-black/20 px-4 py-2 rounded-lg font-medium mb-4 backdrop-blur-sm inline-block">
          Attendance: {attendancePct}% — Minimum required: 75%
        </div>
        
        <p className="max-w-md mx-auto text-red-100 opacity-90 leading-relaxed">
          This student has been automatically disqualified from the final exam due to insufficient attendance. No score prediction is available.
        </p>
      </div>
    </motion.div>
  );
};

export default AutoFailBanner;
