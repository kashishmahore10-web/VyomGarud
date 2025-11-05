import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-vyom-charcoal bg-opacity-80 backdrop-blur-sm">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold font-poppins text-vyom-orange">VyomGarud</h1>
        <div className="hidden md:flex space-x-8">
          <a href="#about" className="hover:text-vyom-orange transition-colors">About</a>
          <a href="#capabilities" className="hover:text-vyom-orange transition-colors">Capabilities</a>
          <a href="#highlights" className="hover:text-vyom-orange transition-colors">Highlights</a>
          <a href="#contact" className="hover:text-vyom-orange transition-colors">Contact</a>
        </div>
        <button className="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
        </button>
      </nav>
    </header>
  );
};

export default Header;