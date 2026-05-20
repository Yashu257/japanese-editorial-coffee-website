import { Language } from '../App';
import { useEffect, useRef, useState } from 'react';

interface InstagramProps {
  language: Language;
}

export default function Instagram({ language }: InstagramProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const text = {
    ja: {
      title: '日々の記録',
      subtitle: 'Instagram',
      follow: 'フォローする',
      handle: '@us_coffee'
    },
    en: {
      title: 'Daily Stories',
      subtitle: 'Instagram',
      follow: 'Follow Us',
      handle: '@us_coffee'
    }
  };

  const posts = [
    {
      image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80',
      caption: language === 'ja' ? '今朝の一杯' : 'Morning cup'
    },
    {
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80',
      caption: language === 'ja' ? '本日のドーナツ' : 'Today\'s donut'
    },
    {
      image: 'https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=600&q=80',
      caption: language === 'ja' ? '静かな午後' : 'Quiet afternoon'
    },
    {
      image: 'https://images.unsplash.com/photo-1501492673258-6d2fda7936a8?w=600&q=80',
      caption: language === 'ja' ? '窓辺の光' : 'Window light'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 px-6 lg:px-12 bg-[#e8e0d5]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-4 font-light">
            {text[language].subtitle}
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#3d3026] mb-6 leading-tight">
            {text[language].title}
          </h2>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-[#5d4e3e] hover:text-[#3d3026] transition-colors duration-300"
          >
            <span>{text[language].handle}</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {posts.map((post, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div 
                className="group bg-white p-4 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:rotate-0"
                style={{ transform: `rotate(${(index % 2 === 0 ? -1 : 1) * 2}deg)` }}
              >
                <div className="relative overflow-hidden mb-3 bg-[#e8e0d5]">
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <p className="text-sm text-[#5d4e3e] text-center font-light italic">
                  {post.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Follow Button */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-block px-8 py-3 bg-[#3d3026] text-white text-sm tracking-wider hover:bg-[#5d4e3e] transition-all duration-500 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            {text[language].follow}
          </a>
        </div>
      </div>
    </section>
  );
}
