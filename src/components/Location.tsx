import { Language } from '../App';
import { useEffect, useRef, useState } from 'react';

interface LocationProps {
  language: Language;
}

export default function Location({ language }: LocationProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const text = {
    ja: {
      title: 'アクセス',
      subtitle: 'Visit Us',
      address: '〒123-4567',
      street: '東京都 小町 1-2-3',
      phone: 'TEL: 03-1234-5678',
      hours: '営業時間',
      weekday: '平日',
      weekend: '土日',
      weekdayHours: '8:00 - 19:00',
      weekendHours: '9:00 - 20:00',
      closed: '定休日: 日曜日',
      note: 'お気軽にお立ち寄りください'
    },
    en: {
      title: 'Location',
      subtitle: 'Visit Us',
      address: '〒123-4567',
      street: '1-2-3 Komachi, Tokyo',
      phone: 'TEL: 03-1234-5678',
      hours: 'Opening Hours',
      weekday: 'Weekdays',
      weekend: 'Weekends',
      weekdayHours: '8:00 - 19:00',
      weekendHours: '9:00 - 20:00',
      closed: 'Closed: Sundays',
      note: 'Feel free to drop by anytime'
    }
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
    <section ref={sectionRef} className="py-24 lg:py-32 px-6 lg:px-12 bg-[#f5f1eb]">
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

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left - Image */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80"
                alt="Café exterior"
                className="w-full h-[500px] object-cover shadow-2xl"
              />
              {/* Map placeholder overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="text-sm font-light mb-1">{text[language].address}</p>
                  <p className="text-lg font-medium">{text[language].street}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Info */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="space-y-8">
              {/* Address */}
              <div className="bg-white p-8 shadow-lg">
                <h3 className="text-sm tracking-wider uppercase text-[#8b7355] mb-4 font-medium">
                  ADDRESS
                </h3>
                <p className="text-[#3d3026] text-lg mb-2">{text[language].address}</p>
                <p className="text-[#5d4e3e] text-lg mb-4">{text[language].street}</p>
                <p className="text-[#6b5d4f] text-sm">{text[language].phone}</p>
              </div>

              {/* Hours */}
              <div className="bg-white p-8 shadow-lg">
                <h3 className="text-sm tracking-wider uppercase text-[#8b7355] mb-6 font-medium">
                  {text[language].hours}
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-[#d4c5b0]/30">
                    <span className="text-[#5d4e3e]">{text[language].weekday}</span>
                    <span className="text-[#3d3026] font-medium">{text[language].weekdayHours}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[#d4c5b0]/30">
                    <span className="text-[#5d4e3e]">{text[language].weekend}</span>
                    <span className="text-[#3d3026] font-medium">{text[language].weekendHours}</span>
                  </div>
                  <p className="text-sm text-[#8b7355] pt-2">{text[language].closed}</p>
                </div>
              </div>

              {/* Note */}
              <div className="bg-[#fff8e7] p-6 shadow-md border-l-4 border-[#d4a574] rotate-[-1deg]">
                <p className="text-sm italic text-[#5d4e3e] font-serif">
                  {text[language].note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
