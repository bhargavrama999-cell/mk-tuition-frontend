import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Have questions about our assessments? Need help logging in? Send us a message and our support team will get back to you shortly.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Contact Details */}
          <div className="bg-blue-900 p-10 text-white flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-8">Get in Touch</h3>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-800 p-3 rounded-full"><MapPin className="text-blue-300" /></div>
                <div>
                  <p className="font-semibold text-lg">Our Location</p>
                  <p className="text-blue-200">123 Education Hub, Sector 45</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-blue-800 p-3 rounded-full"><Phone className="text-blue-300" /></div>
                <div>
                  <p className="font-semibold text-lg">Phone Number</p>
                  <p className="text-blue-200">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-800 p-3 rounded-full"><Mail className="text-blue-300" /></div>
                <div>
                  <p className="font-semibold text-lg">Email Address</p>
                  <p className="text-blue-200">support@mktuition.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 flex flex-col justify-center">
            {sent ? (
              <div className="text-center py-12">
                <div className="bg-green-100 text-green-700 p-6 rounded-xl inline-block mb-4">
                  Message Sent Successfully!
                </div>
                <p className="text-gray-600">We will respond within 24 hours.</p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-blue-600 outline-none transition border" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-blue-600 outline-none transition border" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-blue-600 outline-none transition border" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows="4" className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-2 focus:ring-blue-600 outline-none transition border resize-none" required></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition shadow-md">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
