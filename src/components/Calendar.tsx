import { Language } from '../App';
import { useEffect, useRef, useState } from 'react';

interface CalendarProps {
  language: Language;
}

export default function Calendar({ language }: CalendarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const text = {
    ja: {
      title: '今月のカレンダー',
      subtitle: 'Monthly Events',
      events: [
        { date: '5', day: '金', name: 'ビールナイト', type: 'special' },
        { date: '7', day: '日', name: '定休日', type: 'closed' },
        { date: '12', day: '金', name: 'ライブミュージック', type: 'music' },
        { date: '14', day: '日', name: '定休日', type: 'closed' },
        { date: '18', day: '木', name: 'ドーナツフェア', type: 'donut' },
        { date: '21', day: '日', name: '定休日', type: 'closed' },
        { date: '25', day: '木', name: '自転車ミート', type: 'bike' },
        { date: '28', day: '日', name: '定休日', type: 'closed' }
      ]
    },
    en: {
      title: 'Monthly Calendar',
      subtitle: 'This Month\'s Events',
      events: [
        { date: '5', day: 'Fri', name: 'Beer Night', type: 'special' },
        { date: '7', day: 'Sun', name: 'Closed', type: 'closed' },
        { date: '12', day: 'Fri', name: 'Live Music', type: 'music' },
        { date: '14', day: 'Sun', name: 'Closed', type: 'closed' },
        { date: '18', day: 'Thu', name: 'Donut Fair', type: 'donut' },
        { date: '21', day: 'Sun', name: 'Closed', type: 'closed' },
        { date: '25', day: 'Thu', name: 'Bike Meet', type: 'bike' },
        { date: '28', day: 'Sun', name: 'Closed', type: 'closed' }
      ]
    }
  };

  const typeColors: Record<string, string> = {
    special: 'bg-[#d4a574]',
    closed: 'bg-[#8b8b8b]',
    music: 'bg-[#a67c52]',
    donut: 'bg-[#c99a6e]',
    bike: 'bg-[#9b7653]'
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
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-4 font-light">
            {text[language].subtitle}
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#3d3026] leading-tight">
            {text[language].title}
          </h2>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {text[language].events.map((event, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="group relative bg-white p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Date */}
                <div className="text-center mb-4">
                  <div className="text-5xl font-serif font-light text-[#3d3026] mb-1">
                    {event.date}
                  </div>
                  <div className="text-xs tracking-wider text-[#8b7355]">
                    {event.day}
                  </div>
                </div>

                {/* Event name */}
                <div className="text-center">
                  <div className={`h-1 w-12 mx-auto mb-3 ${typeColors[event.type]}`} />
                  <p className="text-sm font-medium text-[#3d3026] leading-snug">
                    {event.name}
                  </p>
                </div>

                {/* Stamp effect on hover */}
                <div className="absolute -top-2 -right-2 w-16 h-16 rounded-full border-2 border-[#d4a574] opacity-0 group-hover:opacity-20 transition-opacity duration-500 rotate-12" />
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-[#fff8e7] px-8 py-4 shadow-md rotate-[-1deg]">
            <p className="text-sm italic text-[#5d4e3e] font-serif">
              {language === 'ja' 
                ? '詳細はスタッフまでお気軽にお問い合わせください' 
                : 'Please feel free to ask our staff for details'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
