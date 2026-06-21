/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { TESTIMONIALS } from '../types';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <div className="bg-white rounded-3xl border border-blue-50/80 shadow-lg shadow-blue-500/5 p-6 lg:p-8 relative overflow-hidden" id="testimonials-main">
      <div className="absolute top-0 right-0 p-8 opacity-5 text-indigo-600 pointer-events-none select-none">
        <Quote className="w-40 h-40 transform rotate-180" />
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-10 relative z-10" id="testimonials-slider-content">
        
        {/* Left: Avatar & Rating Badge */}
        <div className="flex flex-col items-center shrink-0" id="testimonial-left-avatar">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-md opacity-20 scale-105" />
            <img
              src={current.avatarUrl}
              alt={current.name}
              referrerPolicy="no-referrer"
              className="w-24 h-24 object-cover rounded-full border-4 border-white shadow-md relative z-10"
            />
          </div>

          <div className="flex items-center gap-0.5 mt-4" id="stars-row">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            ))}
          </div>
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1.5 font-mono">
            Rating: 5.0 Sempurna
          </span>
        </div>

        {/* Right: Message & Metadata block */}
        <div className="flex-1 flex flex-col justify-between" id="testimonial-right-text">
          <div>
            <Quote className="w-8 h-8 text-indigo-500/30 mb-2 fill-indigo-500/5" />
            
            <p className="text-slate-700 text-sm md:text-base leading-relaxed italic font-medium">
              "{current.message}"
            </p>

            <div className="mt-4 pt-4 border-t border-slate-50">
              <h4 className="font-extrabold text-slate-800 text-sm md:text-base leading-none">
                {current.name}
              </h4>
              <p className="text-xs text-indigo-600 font-bold mt-1">
                {current.role}
              </p>
              <p className="text-[10.5px] text-slate-400 font-medium">
                {current.school}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 pt-3 border-t border-slate-100" id="testimonials-nav-control">
            <div className="flex gap-1">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-350 cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-indigo-600' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                  title={`Indikator testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={prevTestimonial}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition cursor-pointer"
                title="Sebelum"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition cursor-pointer"
                title="Sesudah"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
