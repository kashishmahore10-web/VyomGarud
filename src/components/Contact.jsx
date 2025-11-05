import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const response = await axios.post('http://localhost:3001/api/contact', formData);
      setStatus(response.data.message);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('Failed to send message. Please try again later.');
      console.error('Submission error:', error);
    }
  };

  return (
    <footer id="contact" className="bg-black py-12">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6 font-poppins">Contact Us</h2>
        <p className="text-gray-400 mb-8">Ready to elevate your operational capabilities? Get in touch with our team.</p>
        
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto text-left">
          <div className="mb-4">
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full p-3 bg-gray-800 rounded border border-gray-700 focus:outline-none focus:border-vyom-orange" />
          </div>
          <div className="mb-4">
            <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full p-3 bg-gray-800 rounded border border-gray-700 focus:outline-none focus:border-vyom-orange" />
          </div>
          <div className="mb-6">
            <textarea name="message" placeholder="Your Message" rows="5" value={formData.message} onChange={handleChange} required className="w-full p-3 bg-gray-800 rounded border border-gray-700 focus:outline-none focus:border-vyom-orange"></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="bg-vyom-orange text-white font-bold py-3 px-8 rounded-full hover:bg-orange-600 transition-colors">
              Send Message
            </button>
          </div>
        </form>
        {status && <p className="mt-6 text-center">{status}</p>}

        <div className="mt-10 border-t border-gray-800 pt-6">
          <p className="text-gray-500">&copy; {new Date().getFullYear()} VyomGarud. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;