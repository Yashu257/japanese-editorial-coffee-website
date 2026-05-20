import { Language } from '../App';
import { useEffect, useState } from 'react';

interface HeroProps {
  language: Language;
}

export default function Hero({ language }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80',
      alt: 'Coffee making'
    },
    {
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1600&q=80',
      alt: 'Café interior'
    },
    {
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&q=80',
      alt: 'Coffee and donuts'
    },
    {
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1600&q=80',
      alt: 'People enjoying coffee'
    }
  ];

  const text = {
    ja: {
      title: 'コーヒーと共に、',
      title2: '日々を紡ぐ',
      subtitle: 'Where Every Cup Tells a Story'
    },
    en: {
      title: 'Weaving Days',
      title2: 'With Coffee',
      subtitle: 'A Small Town Sanctuary'
    }
  };

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-2000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <div
          className={`transition-all duration-1500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white mb-2 tracking-tight leading-tight">
            {text[language].title}
          </h1>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white mb-8 tracking-tight leading-tight">
            {text[language].title2}
          </h1>
          <p className="text-sm md:text-base text-white/90 tracking-[0.3em] font-light uppercase">
            {text[language].subtitle}
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-white/70 tracking-widest font-light">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/70 to-transparent" />
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-12 h-px transition-all duration-500 ${
              index === currentSlide ? 'bg-white/90' : 'bg-white/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
