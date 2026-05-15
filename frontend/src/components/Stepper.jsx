import { Check } from 'lucide-react';

const Stepper = ({ currentStep }) => {
  const steps = [
    { id: 1, label: 'Student Info' },
    { id: 2, label: 'Assessment Marks' },
    { id: 3, label: 'Prediction' },
  ];

  return (
    <div className="flex items-center justify-center w-full max-w-3xl mx-auto">
      {steps.map((step, index) => {
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;

        return (
          <div key={step.id} className="flex items-center relative flex-1 last:flex-none">
            <div className="flex flex-col items-center relative z-10">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
                  isActive 
                    ? 'bg-primary border-primary text-white' 
                    : isCompleted 
                      ? 'bg-pass border-pass text-white' 
                      : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {isCompleted ? <Check size={20} /> : <span className="font-medium">{step.id}</span>}
              </div>
              <span className={`absolute top-12 text-sm whitespace-nowrap font-medium ${isActive || isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                {step.label}
              </span>
            </div>
            
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 bg-gray-200">
                <div 
                  className="h-full bg-pass transition-all duration-500 ease-in-out" 
                  style={{ width: isCompleted ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
