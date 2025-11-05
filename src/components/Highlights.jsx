import React from 'react';

const highlights = [
  'Advanced AI-driven autonomous flight modes.',
  'Encrypted communication links for secure operations.',
  'Modular design for easy maintenance and upgrades.',
];

const Highlights = () => {
  return (
    <section id="highlights" className="py-20 bg-vyom-charcoal">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 font-poppins">Key Highlights</h2>
        <ul className="max-w-2xl mx-auto space-y-4">
          {highlights.map((highlight, index) => (
            <li key={index} className="flex items-center text-lg"><span className="text-vyom-orange mr-3">✓</span> {highlight}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Highlights;