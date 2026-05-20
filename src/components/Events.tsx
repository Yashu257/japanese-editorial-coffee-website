import { Language } from '../App';
import { useEffect, useRef, useState } from 'react';

interface EventsProps {
  language: Language;
}

export default function Events({ language }: EventsProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const text = {
    ja: {
      title: 'イベント',
      subtitle: 'Community Events',
      events: [
        {
          title: 'ライブミュージック',
          subtitle: 'Live Music Night',
          date: '毎月第2金曜日',
          time: '19:00 - 21:00',
          desc: '地元のミュージシャンによる心温まる演奏'
        },
        {
          title: 'ビールナイト',
          subtitle: 'Craft Beer Evening',
          date: '毎月第1金曜日',
          time: '18:00 - 22:00',
          desc: '厳選クラフトビールとおつまみ'
        },
        {
          title: '自転車ミート',
          subtitle: 'Bike Gathering',
          date: '毎月第4木曜日',
          time: '17:00 - 20:00',
          desc: 'サイクリスト同士の交流会'
        },
        {
          title: '季節のフェス',
          subtitle: 'Seasonal Festival',
          date: '季節ごと',
          time: '終日',
          desc: '地域の皆さまと楽しむ特別な日'
        }
      ]
    },
    en: {
      title: 'Events',
      subtitle: 'Community Events',
      events: [
        {
          title: 'Live Music Night',
          subtitle: 'ライブミュージック',
          date: 'Every 2nd Friday',
          time: '19:00 - 21:00',
          desc: 'Heartwarming performances by local musicians'
        },
        {
          title: 'Craft Beer Evening',
          subtitle: 'ビールナイト',
          date: 'Every 1st Friday',
          time: '18:00 - 22:00',
          desc: 'Selected craft beers and snacks'
        },
        {
          title: 'Bike Gathering',
          subtitle: '自転車ミート',
          date: 'Every 4th Thursday',
          time: '17:00 - 20:00',
          desc: 'Cyclist meetup and exchange'
        },
        {
          title: 'Seasonal Festival',
          subtitle: '季節のフェス',
          date: 'Seasonal',
          time: 'All Day',
          desc: 'Special days to enjoy with the community'
        }
      ]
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
    <section ref={sectionRef} className="py-24 lg:py-32 px-6 lg:px-12 bg-[#ebe5dc]">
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

        {/* Events Grid - Poster Style */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {text[language].events.map((event, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="group relative bg-white p-8 lg:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#d4a574]" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#d4a574]" />
                
                {/* Content */}
                <div className="relative">
                  <div className="mb-6">
                    <h3 className="font-serif text-3xl lg:text-4xl text-[#3d3026] mb-2 leading-tight">
                      {event.title}
                    </h3>
                    <p className="text-sm text-[#8b7355] tracking-wide">
                      {event.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-[#d4a574]" />
                      <span className="text-sm font-medium text-[#5d4e3e]">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-[#d4a574]" />
                      <span className="text-sm font-medium text-[#5d4e3e]">{event.time}</span>
                    </div>
                  </div>

                  <p className="text-[#6b5d4f] leading-relaxed font-light">
                    {event.desc}
                  </p>

                  {/* Stamp effect */}
                  <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full border-2 border-[#d4a574] flex items-center justify-center opacity-0 group-hover:opacity-30 transition-all duration-500 rotate-12">
                    <span className="text-xs font-bold text-[#d4a574]">EVENT</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-[#fff8e7] px-8 py-4 shadow-md rotate-[1deg] border-l-4 border-[#d4a574]">
            <p className="text-sm italic text-[#5d4e3e] font-serif">
              {language === 'ja' 
                ? 'イベントの詳細はInstagramでチェック' 
                : 'Check Instagram for event details'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
