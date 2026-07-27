import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { MOCK_REVIEWS } from "../data/mockData";

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % MOCK_REVIEWS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + MOCK_REVIEWS.length) % MOCK_REVIEWS.length);
  };

  const current = MOCK_REVIEWS[currentIndex];

  const partners = [
    "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&q=80&w=300",
    "https://images.unsplash.com/photo-1516876437184-593fda40c7ce?auto=format&fit=crop&q=80&w=300",
    "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=300",
    "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=300",
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        {/* Testimonial Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Verified Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our Clients Say
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80 relative">
          <Quote className="w-12 h-12 text-blue-100 absolute top-8 left-8 -z-0" />

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <p className="text-base sm:text-xl font-medium text-slate-800 leading-relaxed italic">
              "{current.comment}"
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-4">
                <img
                  src={current.authorPhoto}
                  alt={current.authorName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-600"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{current.authorName}</h4>
                  <p className="text-xs text-slate-500">{current.authorRole}</p>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2.5 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted Partners */}
        <div className="pt-8 text-center space-y-6">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Institutional Partners & Financial Escrow Advisors
          </span>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-70">
            <span className="font-extrabold text-xl tracking-tighter text-slate-800 uppercase">
              First Bank Private
            </span>
            <span className="font-extrabold text-xl tracking-tighter text-slate-800 uppercase">
              Zenith Escrow
            </span>
            <span className="font-extrabold text-xl tracking-tighter text-slate-800 uppercase">
              Mayfair Global
            </span>
            <span className="font-extrabold text-xl tracking-tighter text-slate-800 uppercase">
              Eko Atlantic
            </span>
            <span className="font-extrabold text-xl tracking-tighter text-slate-800 uppercase">
              Dubai Land Dept
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
