import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);
  const { t } = useLanguage();

  const reviews = [
    {
      text: t('reviews.review1'),
      author: t('reviews.author1'),
      location: t('reviews.location1'),
    },
    {
      text: t('reviews.review2'),
      author: t('reviews.author2'),
      location: t('reviews.location2'),
    },
    {
      text: t('reviews.review3'),
      author: t('reviews.author3'),
      location: t('reviews.location3'),
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [reviews.length]);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        strokeWidth={1.5}
        className="text-amber-500 fill-current"
      />
    ));
  };

  return (
    <section className="overflow-x-hidden py-20 sm:py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-12 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extralight text-slate-900 mb-6 sm:mb-8 tracking-tight">
            {t('reviews.title')}
          </h2>
          <div className="w-16 h-px bg-slate-300 mx-auto mb-6 sm:mb-8"></div>
          <div className="flex items-center justify-center space-x-2 mb-4">
            {renderStars()}
            <span className="text-xl font-light text-slate-900 ml-3">4.9</span>
          </div>
          <p className="text-base text-slate-600 font-light">
            {t('reviews.rating')}
          </p>
        </div>

        <div className="relative px-2 sm:px-6">
          <div className="luxury-card px-12 py-8 sm:p-12 lg:p-16 transition-all duration-500 rounded-lg">
            <div className="text-center">
              <Quote size={32} strokeWidth={1.5} className="text-slate-300 mx-auto mb-6 sm:mb-8" />

              <blockquote
                key={currentReview}
                className="text-base sm:text-xl lg:text-2xl text-slate-700 leading-relaxed mb-6 sm:mb-8 font-light animate-fade-in"
              >
                &ldquo;{reviews[currentReview].text}&rdquo;
              </blockquote>

              <div className="text-lg font-light text-slate-900 tracking-wide">
                {reviews[currentReview].author}
              </div>
              <div className="text-slate-600 mt-1 font-light text-sm">
                {reviews[currentReview].location}
              </div>
            </div>
          </div>

          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-sm flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all duration-300 hover:shadow-md hover:scale-105 focus:outline-none border border-slate-200/70"
            type="button"
            aria-label="Recenzia anterioară"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-sm flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all duration-300 hover:shadow-md hover:scale-105 focus:outline-none border border-slate-200/70"
            type="button"
            aria-label="Recenzia următoare"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>

          <div className="flex justify-center items-center gap-1 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentReview(index)}
                className="flex h-9 w-9 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-slate-400"
                type="button"
                aria-label={`Recenzia ${index + 1}`}
                aria-current={index === currentReview ? 'true' : undefined}
              >
                <span
                  className={`block w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentReview ? 'bg-slate-800 scale-125' : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
