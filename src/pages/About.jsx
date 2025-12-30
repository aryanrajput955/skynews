import React, { useState } from 'react';
import AdPlaceholder from '../components/AdPlaceholder';
import officeImg from '../assets/office.png';
import teamImg from '../assets/team.png';

const About = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    // Clear error for field when user starts typing
    if (errors[id]) {
        setErrors(prev => ({ ...prev, [id]: '' }));
    }
  };

  const validate = () => {
      const newErrors = {};
      
      if (!formData.name.trim()) {
          newErrors.name = 'Name is required';
      }

      if (!formData.email.trim()) {
          newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = 'Please enter a valid email address';
      }

      if (!formData.message.trim()) {
          newErrors.message = 'Message is required';
      }

      return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length === 0) {
        // Simulate successful submission
        console.log('Form data:', formData);
        setIsSubmitted(true);
        // Reset form (optional, depending on UX choice. Here we show a success message instead of the form)
    } else {
        setErrors(newErrors);
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      
      {/* Hero Section with Image */}
      <div className="relative h-[400px] w-full mb-16">
          <img src={officeImg} alt="SkyNews Office" className="w-full h-full object-cover brightness-[0.6]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-5xl md:text-7xl font-serif font-medium text-white mb-6 drop-shadow-lg">About SkyNews</h1>
              <div className="w-24 h-1 bg-red-600 rounded-full"></div>
          </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="prose prose-xl mx-auto text-center text-gray-600 mb-20">
            <p className="font-serif italic text-2xl md:text-3xl leading-relaxed text-gray-800">
                "Delivering global perspectives on Travel, Fashion, Health, Tech, and Entertainment for the modern reader."
            </p>
        </div>

        {/* Story Section - Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
             <div>
                <h2 className="text-3xl font-serif font-bold text-sky-900 mb-6 relative inline-block">
                    Our Story
                    <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-red-600"></span>
                </h2>
                <div className="text-gray-600 space-y-4 leading-relaxed font-serif text-lg">
                    <p>
                        Founded in 2024, SkyNews was born from a simple idea: that news should be as beautiful as it is informative. We believe in the power of storytelling to connect people across borders and cultures.
                    </p>
                    <p>
                         Whether you're planning your next sustainable getaway, staying ahead of tech trends, or seeking wellness advice, SkyNews is your trusted companion.
                    </p>
                </div>
             </div>
             <div className="relative aspect-[4/3] shadow-xl">
                 <img src={teamImg} alt="SkyNews Team" className="w-full h-full object-cover" />
                 <div className="absolute -bottom-4 -right-4 bg-sky-900 text-white p-6 max-w-xs shadow-lg hidden md:block">
                     <p className="font-serif italic text-sm">"Journalism that respects your time and intelligence."</p>
                 </div>
             </div>
        </div>

        {/* Values Section */}
        <div className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {['Integrity', 'Accuracy', 'Perspective'].map((value) => (
                <div key={value} className="p-8 bg-gray-50 border-t-2 border-red-600 shadow-sm transition-transform hover:-translate-y-1">
                    <h3 className="text-xl font-bold text-gray-900 uppercase tracking-widest mb-3">{value}</h3>
                    <p className="text-gray-500 text-sm font-serif">Committed to the highest standards of reporting and storytelling.</p>
                </div>
            ))}
        </div>

        {/* Ad Break */}
        <div className="my-12 flex justify-center border-b border-gray-100 pb-12">
            <AdPlaceholder width={728} height={90} label="About Page Ad" />
        </div>

        {/* Contact Section */}
        <div className="max-w-3xl mx-auto mb-20" id="contact-form">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-serif font-bold text-sky-900 mb-2">Get in Touch</h2>
                <p className="text-gray-500">We'd love to hear from you. Fill out the form below.</p>
            </div>
            
            {isSubmitted ? (
                 <div className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-lg text-center shadow-sm">
                    <div className="mb-4 text-green-600">
                        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-2">Message Sent!</h3>
                    <p className="text-lg">Thank you for reaching out. We'll get back to you shortly.</p>
                    <button onClick={() => {setIsSubmitted(false); setFormData({name: '', email: '', subject: 'General Inquiry', message: ''})}} className="mt-6 text-sm font-bold uppercase tracking-widest text-green-700 hover:text-green-900 underline">Send another message</button>
                 </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 md:p-10 shadow-lg border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-600"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Name</label>
                            <input 
                                type="text" 
                                id="name" 
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 bg-gray-50 border-b-2 focus:outline-none transition-colors ${errors.name ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-sky-900'}`} 
                                placeholder="Your Name" 
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 bg-gray-50 border-b-2 focus:outline-none transition-colors ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-sky-900'}`} 
                                placeholder="your@email.com" 
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="subject" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Subject</label>
                        <div className="relative">
                            <select 
                                id="subject" 
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:border-sky-900 focus:outline-none transition-colors appearance-none"
                            >
                                <option>General Inquiry</option>
                                <option>Editorial Feedback</option>
                                <option>Advertising Opportunities</option>
                                <option>Report a Correction</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Message</label>
                        <textarea 
                            id="message" 
                            rows="5" 
                            value={formData.message}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 bg-gray-50 border-b-2 focus:outline-none transition-colors ${errors.message ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-sky-900'}`} 
                            placeholder="Your message here..."
                        ></textarea>
                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>

                    <div className="text-center pt-4">
                        <button type="submit" className="bg-sky-900 hover:bg-black text-white font-bold py-4 px-12 uppercase tracking-widest text-xs transition-all duration-300">
                            Send Message
                        </button>
                    </div>
                </form>
            )}
        </div>

      </div>
    </div>
  );
};

export default About;
