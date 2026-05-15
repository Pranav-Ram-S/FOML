import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Stepper from '../components/Stepper';
import Step1_StudentInfo from '../components/Step1_StudentInfo';
import Step2_Marks from '../components/Step2_Marks';
import Step3_Prediction from '../components/Step3_Prediction';

const Home = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [studentData, setStudentData] = useState({
    name: '',
    id: '',
    model: 'random_forest',
    attendance_pct: 80,
    internal_1: 25,
    internal_2: 25,
    internal_3: 25,
    assignment_marks: 10,
  });

  const [predictionResult, setPredictionResult] = useState(null);
  const [trendData, setTrendData] = useState(null);

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  const handleReset = () => {
    setCurrentStep(1);
    setPredictionResult(null);
    setTrendData(null);
    setStudentData({
      ...studentData,
      name: '',
      id: '',
      attendance_pct: 80,
    });
  };

  const updateData = (field, value) => {
    setStudentData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative min-h-[calc(100vh-64px)]">
      <div className="mb-12">
        <h1 className="text-4xl text-center mb-4 text-primary">Student Final Score Predictor</h1>
        <p className="text-center text-gray-500 max-w-2xl mx-auto">
          Enter student details and internal marks to predict their final exam score using our trained machine learning models.
        </p>
      </div>

      <Stepper currentStep={currentStep} />

      <div className="mt-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-10 relative overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <Step1_StudentInfo 
                data={studentData} 
                updateData={updateData} 
                onNext={handleNext} 
              />
            </motion.div>
          )}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <Step2_Marks 
                data={studentData} 
                updateData={updateData} 
                onNext={handleNext}
                onBack={handleBack}
                setPredictionResult={setPredictionResult}
                setTrendData={setTrendData}
              />
            </motion.div>
          )}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <Step3_Prediction 
                data={studentData} 
                result={predictionResult} 
                trend={trendData}
                onReset={handleReset} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Home;
