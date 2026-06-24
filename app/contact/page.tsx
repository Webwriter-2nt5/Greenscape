'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'design',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', phone: '', service: 'design', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-20 bg-[var(--color-neutral-cream)] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-sora text-4xl md:text-5xl font-bold text-[var(--color-deep-charcoal)] mb-6">
            Get an Estimate
          </h1>
          <p className="font-inter text-lg text-gray-600">
            Take the first step toward your landscape transformation. Fill out the form below, and our team will contact you to schedule a consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 bg-[var(--color-primary-green)] text-white p-10 md:p-12 flex flex-col justify-between">
            <div>
              <h3 className="font-sora text-2xl font-semibold mb-8">Contact Information</h3>
              <ul className="space-y-8 font-inter">
                <li className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-[var(--color-accent-gold)] shrink-0" />
                  <span>123 Innovation Drive, Suite 100<br/>Metropolis, NY 10001</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-[var(--color-accent-gold)] shrink-0" />
                  <span>(555) 123-4567</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-[var(--color-accent-gold)] shrink-0" />
                  <span>hello@greenscape.com</span>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-[var(--color-accent-gold)] shrink-0" />
                  <span>Mon-Fri: 8:00 AM - 6:00 PM<br/>Sat: By Appointment Only</span>
                </li>
              </ul>
            </div>
            
            {/* Decorative pattern */}
            <div className="mt-12 opacity-20">
               <svg viewBox="0 0 100 100" className="w-32 h-32 fill-current">
                 <path d="M50 0 C77.6 0 100 22.4 100 50 C100 77.6 77.6 100 50 100 C22.4 100 0 77.6 0 50 C0 22.4 22.4 0 50 0 Z" />
               </svg>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 p-10 md:p-12">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-[var(--color-primary-green)]/10 text-[var(--color-primary-green)] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-sora text-3xl font-bold text-[var(--color-deep-charcoal)]">Request Received!</h3>
                <p className="font-inter text-gray-600 max-w-md">
                  Thank you for reaching out. One of our design specialists will contact you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-inter text-sm font-medium text-[var(--color-deep-charcoal)]">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-primary-green)] focus:ring-2 focus:ring-[var(--color-primary-green)]/20 outline-none transition-all font-inter"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-inter text-sm font-medium text-[var(--color-deep-charcoal)]">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-primary-green)] focus:ring-2 focus:ring-[var(--color-primary-green)]/20 outline-none transition-all font-inter"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="font-inter text-sm font-medium text-[var(--color-deep-charcoal)]">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-primary-green)] focus:ring-2 focus:ring-[var(--color-primary-green)]/20 outline-none transition-all font-inter"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="font-inter text-sm font-medium text-[var(--color-deep-charcoal)]">Service of Interest</label>
                    <select 
                      id="service" 
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-primary-green)] focus:ring-2 focus:ring-[var(--color-primary-green)]/20 outline-none transition-all font-inter bg-white"
                    >
                      <option value="design">Landscape Design</option>
                      <option value="maintenance">Monthly Maintenance</option>
                      <option value="hardscaping">Custom Hardscaping</option>
                      <option value="irrigation">Smart Irrigation</option>
                      <option value="commercial">Commercial Grounds</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="font-inter text-sm font-medium text-[var(--color-deep-charcoal)]">Project Details</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[var(--color-primary-green)] focus:ring-2 focus:ring-[var(--color-primary-green)]/20 outline-none transition-all font-inter resize-none"
                    placeholder="Tell us a bit about your vision..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[var(--color-deep-charcoal)] hover:bg-[var(--color-primary-green)] text-white font-sora font-semibold py-4 rounded-xl transition-colors shadow-lg shadow-[var(--color-deep-charcoal)]/10 flex justify-center items-center h-14"
                >
                  {isSubmitting ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    "Submit Request"
                  )}
                </button>
                <p className="text-center text-xs text-gray-400 font-inter mt-4">
                  By submitting this form, you agree to our Privacy Policy.
                </p>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
