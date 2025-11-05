import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center text-center bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1516822432901-200825379154?q=80&w=2070&auto=format&fit=crop')"}}>
      <div className="bg-black bg-opacity-60 p-8 rounded-lg">
        <h1 className="text-6xl md:text-8xl font-extrabold font-poppins text-white tracking-wider">
          VYOM<span className="text-vyom-orange">GARUD</span>
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-gray-300">Precision Engineering. Advanced Autonomy. Unmatched Reliability.</p>
        <button className="mt-8 bg-vyom-orange text-white font-bold py-3 px-8 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105">Explore Systems</button>
      </div>
    </section>
  );
};

export default Hero;