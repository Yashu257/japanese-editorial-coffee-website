import { Language } from '../App';
import { useEffect, useRef, useState } from 'react';

interface MenuProps {
  language: Language;
}

export default function Menu({ language }: MenuProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const text = {
    ja: {
      title: 'メニュー',
      subtitle: 'Our Selection',
      coffee: 'コーヒー',
      donuts: 'ドーナツ',
      desserts: 'デザート',
      items: {
        coffee: [
          { name: 'ブレンドコーヒー', price: '¥450', desc: '毎日の一杯' },
          { name: 'カフェラテ', price: '¥550', desc: 'なめらかなミルク' },
          { name: 'エスプレッソ', price: '¥400', desc: '濃厚な一杯' }
        ],
        donuts: [
          { name: 'シュガードーナツ', price: '¥280', desc: '自家製' },
          { name: 'チョコレート', price: '¥320', desc: '濃厚チョコ' },
          { name: '抹茶', price: '¥340', desc: '季節限定' }
        ],
        desserts: [
          { name: 'チーズケーキ', price: '¥480', desc: 'なめらか' },
          { name: 'アップルパイ', price: '¥520', desc: '温かい' }
        ]
      }
    },
    en: {
      title: 'Menu',
      subtitle: 'Our Selection',
      coffee: 'Coffee',
      donuts: 'Donuts',
      desserts: 'Desserts',
      items: {
        coffee: [
          { name: 'House Blend', price: '¥450', desc: 'Daily Cup' },
          { name: 'Café Latte', price: '¥550', desc: 'Smooth Milk' },
          { name: 'Espresso', price: '¥400', desc: 'Rich Shot' }
        ],
        donuts: [
          { name: 'Sugar Donut', price: '¥280', desc: 'House-made' },
          { name: 'Chocolate', price: '¥320', desc: 'Rich Chocolate' },
          { name: 'Matcha', price: '¥340', desc: 'Seasonal' }
        ],
        desserts: [
          { name: 'Cheesecake', price: '¥480', desc: 'Smooth' },
          { name: 'Apple Pie', price: '¥520', desc: 'Warm' }
        ]
      }
    }
  };

  const images = {
    coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
    donuts: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
    desserts: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80'
  };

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
    <section ref={sectionRef} className="py-24 lg:py-32 px-6 lg:px-12 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-4 font-light">
            {text[language].subtitle}
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#3d3026] leading-tight">
            {text[language].title}
          </h2>
        </div>

        {/* Menu Grid */}
        <div className="space-y-16 lg:space-y-24">
          {/* Coffee */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="relative group overflow-hidden shadow-2xl">
                <img
                  src={images.coffee}
                  alt="Coffee"
                  className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h3 className="absolute bottom-6 left-6 font-serif text-4xl text-white">
                  {text[language].coffee}
                </h3>
              </div>
            </div>
            <div
              className={`transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="space-y-6">
                {text[language].items.coffee.map((item, index) => (
                  <div key={index} className="border-b border-[#d4c5b0]/30 pb-4">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-medium text-[#3d3026]">{item.name}</h4>
                      <span className="text-lg font-serif text-[#8b7355]">{item.price}</span>
                    </div>
                    <p className="text-sm text-[#6b5d4f] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Donuts */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`lg:order-2 transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="relative group overflow-hidden shadow-2xl">
                <img
                  src={images.donuts}
                  alt="Donuts"
                  className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h3 className="absolute bottom-6 left-6 font-serif text-4xl text-white">
                  {text[language].donuts}
                </h3>
              </div>
            </div>
            <div
              className={`lg:order-1 transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="space-y-6">
                {text[language].items.donuts.map((item, index) => (
                  <div key={index} className="border-b border-[#d4c5b0]/30 pb-4">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-medium text-[#3d3026]">{item.name}</h4>
                      <span className="text-lg font-serif text-[#8b7355]">{item.price}</span>
                    </div>
                    <p className="text-sm text-[#6b5d4f] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desserts */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 delay-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="relative group overflow-hidden shadow-2xl">
                <img
                  src={images.desserts}
                  alt="Desserts"
                  className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h3 className="absolute bottom-6 left-6 font-serif text-4xl text-white">
                  {text[language].desserts}
                </h3>
              </div>
            </div>
            <div
              className={`transition-all duration-1000 delay-900 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="space-y-6">
                {text[language].items.desserts.map((item, index) => (
                  <div key={index} className="border-b border-[#d4c5b0]/30 pb-4">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-medium text-[#3d3026]">{item.name}</h4>
                      <span className="text-lg font-serif text-[#8b7355]">{item.price}</span>
                    </div>
                    <p className="text-sm text-[#6b5d4f] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
