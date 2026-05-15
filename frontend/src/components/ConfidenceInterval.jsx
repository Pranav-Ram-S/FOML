const ConfidenceInterval = ({ lower, upper, predicted }) => {
  // Normalize positions for a 0-100 scale
  const leftPos = Math.max(0, lower);
  const rightPos = Math.min(100, upper);
  const predPos = predicted;
  
  const width = rightPos - leftPos;
  
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-end mb-4">
        <h4 className="font-serif text-lg text-gray-800">Confidence Range</h4>
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          {lower} - {upper}
        </span>
      </div>
      
      <div className="relative h-12 flex items-center px-4">
        {/* Background track */}
        <div className="absolute left-0 right-0 h-2 bg-gray-100 rounded-full mx-4"></div>
        
        {/* Highlighted range */}
        <div 
          className="absolute h-2 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 rounded-full mx-4"
          style={{ left: `${leftPos}%`, width: `${width}%` }}
        ></div>
        
        {/* Start marker */}
        <div 
          className="absolute w-0.5 h-4 bg-gray-300 transform -translate-x-1/2 -mt-1 mx-4"
          style={{ left: `${leftPos}%` }}
        >
          <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-500">
            {lower}
          </span>
        </div>
        
        {/* End marker */}
        <div 
          className="absolute w-0.5 h-4 bg-gray-300 transform -translate-x-1/2 -mt-1 mx-4"
          style={{ left: `${rightPos}%` }}
        >
          <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-500">
            {upper}
          </span>
        </div>
        
        {/* Predicted diamond marker */}
        <div 
          className="absolute w-4 h-4 bg-primary rotate-45 transform -translate-x-1/2 shadow-sm border border-white mx-4 z-10"
          style={{ left: `${predPos}%` }}
        >
          <div className="absolute w-full h-full animate-ping bg-primary opacity-40 rounded-full -m-1 p-2"></div>
        </div>
      </div>
      
      <p className="mt-4 text-sm text-gray-500 text-center">
        There is a 90% likelihood the final score falls between <strong>{lower}</strong> and <strong>{upper}</strong>.
      </p>
    </div>
  );
};

export default ConfidenceInterval;
