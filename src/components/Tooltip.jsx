import React, { useState } from 'react';

export default function Tooltip({ children, text }) {
  const [show, setShow] = useState(false);

  return (
    <div 
      className="relative flex items-center cursor-help"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-[#fdfbf7] border border-[#c9302c] shadow-lg p-3 text-sm text-[#2c2722] font-sans">
          {text}
          {/* Small triangle arrow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#c9302c]"></div>
        </div>
      )}
    </div>
  );
}
