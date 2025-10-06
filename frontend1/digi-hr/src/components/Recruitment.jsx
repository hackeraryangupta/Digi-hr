import React from 'react';
import rescru from '../assets/recruit.jpg';

function Recruitment() {
  return (
    <section className="relative w-full h-[400px] md:h-[450px] lg:h-[500px] my-12 overflow-hidden">
      {/* Background Image */}
      <img
        src={rescru}
        alt="People working together"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-opacity-40 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col md:flex-row items-center justify-between h-full px-4 md:px-12 lg:px-20 text-white">
        {/* Left text */}
        <div className="flex-1 max-w-2xl space-y-4 text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold leading-tight">
            TalentMesh Report: The Current Campus Hiring Trends 2025
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl font-medium">
            Talent Mesh. support the college campus freshers to get placed in top companies with online training program.
          </p>
        </div>

        {/* Right image */}
        <div className="flex-1 flex justify-center md:justify-end mt-6 md:mt-0">
          <img
            src=""
           
            className="w-[120px] sm:w-[160px] md:w-[200px] lg:w-[220px] object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Recruitment;
