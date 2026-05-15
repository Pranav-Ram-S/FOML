import { useEffect } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const Step1_StudentInfo = ({ data, updateData, onNext }) => {
  const handleGenerateId = () => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    updateData('id', `STU${randomNum}`);
  };

  useEffect(() => {
    if (!data.id) handleGenerateId();
  }, []);

  const getAttendanceBadge = () => {
    if (data.attendance_pct < 75) {
      return (
        <div className="flex items-center mt-2 text-sm text-autofail bg-red-50 px-3 py-1.5 rounded-full inline-flex border border-red-100 font-medium">
          <AlertCircle size={16} className="mr-2" />
          ⚠ Below 75% — Auto Fail will apply
        </div>
      );
    }
    if (data.attendance_pct >= 75 && data.attendance_pct < 80) {
      return (
        <div className="flex items-center mt-2 text-sm text-atrisk bg-orange-50 px-3 py-1.5 rounded-full inline-flex border border-orange-100 font-medium">
          <AlertCircle size={16} className="mr-2" />
          ⚠ Borderline attendance
        </div>
      );
    }
    return (
      <div className="flex items-center mt-2 text-sm text-pass bg-green-50 px-3 py-1.5 rounded-full inline-flex border border-green-100 font-medium">
        <CheckCircle2 size={16} className="mr-2" />
        ✓ Attendance OK
      </div>
    );
  };

  const isFormValid = data.name.trim() !== '' && data.id.trim() !== '';

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-2xl font-serif mb-6 text-gray-800">Student Information</h2>
      
      <div className="space-y-6 flex-grow">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
          <input 
            type="text" 
            value={data.name}
            onChange={(e) => updateData('name', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none"
            placeholder="e.g. Jane Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
          <div className="flex">
            <input 
              type="text" 
              value={data.id}
              onChange={(e) => updateData('id', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none"
              placeholder="e.g. STU123"
            />
            <button 
              onClick={handleGenerateId}
              className="px-4 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg text-sm text-gray-600 hover:bg-gray-200 transition-colors"
            >
              Generate
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Attendance Percentage (%)</label>
          <input 
            type="number" 
            min="0" max="100"
            value={data.attendance_pct}
            onChange={(e) => updateData('attendance_pct', Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none"
          />
          {getAttendanceBadge()}
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button 
          onClick={onNext}
          disabled={!isFormValid}
          className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
            isFormValid 
              ? 'bg-primary text-white hover:bg-primary-hover shadow-md hover:shadow-lg' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Next &rarr;
        </button>
      </div>
    </div>
  );
};

export default Step1_StudentInfo;
