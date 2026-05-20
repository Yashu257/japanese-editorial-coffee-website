import { Language } from '../App';
import { useEffect, useRef, useState } from 'react';

interface GalleryProps {
  language: Language;
}

export default function Gallery({ language }: GalleryProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const text = {
    ja: {
      title: 'ギャラリー',
      subtitle: 'Daily Moments'
    },
    en: {
      title: 'Gallery',
      subtitle: 'Daily Moments'
    }
  };

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80',
      tall: true
    },
    {
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
      tall: false
    },
    {
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
      tall: false
    },
    {
      url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
      tall: true
    },
    {
      url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80',
      tall: false
    },
    {
      url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
      tall: true
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 px-6 lg:px-12 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-4 font-light">
            {text[language].subtitle}
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#3d3026] leading-tight">
            {text[language].title}
          </h2>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 ${
                image.tall ? 'row-span-2' : 'row-span-1'
              } ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden bg-[#e8e0d5]">
                <img
                  src={image.url}
                  alt={`Gallery image ${index + 1}`}
                  className={`w-full ${
                    image.tall ? 'h-[600px]' : 'h-[280px]'
                  } object-cover group-hover:scale-110 transition-transform duration-700`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[#8b7355] font-light italic">
            {language === 'ja' 
              ? '日々の瞬間を大切に' 
              : 'Cherishing everyday moments'}
          </p>
        </div>
      </div>
    </section>
  );
}
