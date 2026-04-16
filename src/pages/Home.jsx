import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const CAROUSEL_ITEMS = [
  {
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200&h=500",
    title: "Excel in Your Curriculumn",
    subtitle: "Advanced testing environments tailored for Class 10 and 12.",
  },
  {
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200&h=500",
    title: "AI Performance Analytics",
    subtitle: "Stop guessing. Start improving with our smart feedback algorithms.",
  },
  {
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=1200&h=500",
    title: "Comprehensive Study Material",
    subtitle: "Access thousands of generated MCQs and downloadable PDF notes.",
  }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto carousel effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % CAROUSEL_ITEMS.length);
  const prevSlide = () => setCurrentSlide((p) => (p - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* Hero Carousel Section */}
      <section className="relative w-full h-[500px] overflow-hidden bg-gray-900">
        
        {/* Slides */}
        {CAROUSEL_ITEMS.map((item, idx) => (
          <div 
            key={idx} 
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <div className="absolute inset-0 bg-black/50 z-10" />
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md transform translate-y-[-20px] animate-fade-in-down">
                {item.title}
              </h1>
              <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl drop-shadow">
                {item.subtitle}
              </p>
              <Link to="/login" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 hover:scale-105 transition-all">
                Get Started
              </Link>
            </div>
          </div>
        ))}

        {/* Controls */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/20 text-white rounded-full hover:bg-white/40 backdrop-blur-sm transition">
          <ChevronLeft size={32} />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/20 text-white rounded-full hover:bg-white/40 backdrop-blur-sm transition">
          <ChevronRight size={32} />
        </button>
        
        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {CAROUSEL_ITEMS.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${i === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'}`}
            />
          ))}
        </div>
      </section>

      {/* Feature Highlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800">Why choose MK Tuition Points?</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 rounded"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              📊
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">AI Diagnostics</h3>
            <p className="text-gray-600">Our advanced algorithms analyze your incorrect answers to find exactly which underlying concepts you need to focus on next.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
              📝
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Secure Mock Tests</h3>
            <p className="text-gray-600">Simulate real exam environments with integrated timers, auto-submission algorithms, and robust UI restrictions.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
              📚
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Premium Content</h3>
            <p className="text-gray-600">Gain access to specialized PDFs, meticulously crafted mock exams, and priority querying systems direct to Admin.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
