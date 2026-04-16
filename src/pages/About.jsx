import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">About MK Tuition Points</h1>
        
        <div className="bg-white rounded-2xl shadow-sm p-8 space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed">
            Welcome to MK Tuition Points, a unified Learning Management System built to bridge the gap between rigorous curriculum standards and personalized student feedback. 
          </p>
          
          <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            We aim to empower students through data-driven AI Analytics. Instead of just telling you what score you got, we tell you *why* by analyzing your performance across different curriculum topics, pinpointing where you excel and where you need a little more practice.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">Platform Features</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Dynamic Mock Assessments and Question Banks</li>
            <li>Embedded PDF Course Materials and study guides</li>
            <li>Math/LaTeX powered MCQ support for advanced physics and mathematics</li>
            <li>Real-time query resolutions with our expert tutors</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
