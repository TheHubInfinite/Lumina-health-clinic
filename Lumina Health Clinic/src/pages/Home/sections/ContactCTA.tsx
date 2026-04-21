import React from 'react';
import { Link } from 'react-router-dom';

export const ContactCTA = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-blue-50 rounded-[3rem] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 border border-blue-100">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Have specific questions?</h2>
          <p className="text-slate-600 text-lg">Our support team is ready to help you with insurance queries, specific specialist availability, or medical records.</p>
        </div>
        <Link to="/contact" className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 whitespace-nowrap">
          Visit Contact Page
        </Link>
      </div>
    </div>
  </section>
);
