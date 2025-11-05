import React from 'react';

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Capabilities from "./components/Capabilities.jsx";
import Highlights from "./components/Highlights.jsx";
import Contact from './components/Contact.jsx';

function App() {
  return (
    <div className="bg-vyom-charcoal min-h-screen text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Highlights />
        <Contact />
      </main>
    </div>
  );
}

export default App;
