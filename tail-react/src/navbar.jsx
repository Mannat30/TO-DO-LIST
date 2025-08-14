import React from "react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 px-6 py-4 text-white border-b shadow-lg bg-gradient-to-r from-slate-900/90 via-purple-900/90 to-slate-900/90 backdrop-blur-lg border-white/10">
      <div className="container flex items-center justify-between mx-auto max-w-7xl">
        <div className="flex items-center space-x-3">
          <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
            ✨ TaskFlow
          </div>
        </div>
        
        <div className="items-center hidden space-x-8 md:flex">
          <a href="#" className="relative px-3 py-2 font-medium transition-all duration-300 hover:text-purple-300 group">
            <span className="relative z-10">Home</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="relative px-3 py-2 font-medium transition-all duration-300 hover:text-purple-300 group">
            <span className="relative z-10">About</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="relative px-3 py-2 font-medium transition-all duration-300 hover:text-purple-300 group">
            <span className="relative z-10">Contact</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 text-sm font-bold text-white transition-all duration-300 transform rounded-full shadow-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 hover:scale-105">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
