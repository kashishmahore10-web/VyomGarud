import React from 'react';

const capabilities = [
  {
    title: 'Reconnaissance Drones',
    description: 'High-endurance UAVs for long-range surveillance and intelligence gathering.',
    icon: '👁️',
  },
  {
    title: 'Tactical Systems',
    description: 'Rapid-deployment drones for real-time situational awareness on the battlefield.',
    icon: '🎯',
  },
  {
    title: 'Heavy-Lift Platforms',
    description: 'Robust UAVs designed for logistics, supply chain, and payload delivery.',
    icon: '📦',
  },
  {
    title: 'Custom Solutions',
    description: 'Tailor-made UAV systems to meet specific operational requirements.',
    icon: '🔧',
  },
];

const Capabilities = () => {
  return (
    <section id="capabilities" className="py-20 bg-black bg-opacity-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 font-poppins">Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-vyom-orange hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-4">{cap.icon}</div>
              <h3 className="text-2xl font-bold mb-2 font-poppins">{cap.title}</h3>
              <p className="text-gray-400">{cap.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;