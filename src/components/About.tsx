import { Language } from '../App';
import { useEffect, useRef, useState } from 'react';

interface AboutProps {
  language: Language;
}

export default function About({ language }: AboutProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const text = {
    ja: {
      subtitle: 'Our Story',
      title: '物語',
      paragraph1: '小さな町の片隅で、私たちは毎朝コーヒーを淹れています。',
      paragraph2: '一杯のコーヒーには、焙煎士の想い、バリスタの技、そして訪れる人々の日常が溶け込んでいます。',
      paragraph3: '私たちは、ただのカフェではありません。ここは、地域の人々が集い、語らい、そして心を休める場所。温かな光と木の香りに包まれながら、ゆっくりと時間が流れていきます。',
      note: '丁寧に、心を込めて'
    },
    en: {
      subtitle: 'Our Story',
      title: 'The Tale',
      paragraph1: 'In a corner of a small town, we brew coffee every morning.',
      paragraph2: 'Each cup contains the thoughts of the roaster, the skill of the barista, and the daily life of those who visit.',
      paragraph3: 'We are not just a café. This is a place where community gathers, converses, and rests their hearts. Time flows slowly, wrapped in warm light and the scent of wood.',
      note: 'With care, with heart'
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
    <section ref={sectionRef} className="py-24 lg:py-32 px-6 lg:px-12 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Images collage */}
          <div className="relative">
            <div
              className={`transition-all duration-1000 delay-100 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80"
                  alt="Café interior"
                  className="w-full h-[500px] object-cover shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-white shadow-xl p-4 rotate-3">
                  <img
                    src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&q=80"
                    alt="Coffee detail"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Handwritten note */}
              <div className="absolute -top-4 -left-4 bg-[#fff8e7] p-4 rotate-[-3deg] shadow-lg border-l-4 border-[#d4a574]">
                <p className="text-sm italic text-[#3d3026] font-serif">
                  {text[language].note}
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Text */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#8b7355] mb-4 font-light">
              {text[language].subtitle}
            </p>
            <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#3d3026] mb-8 leading-tight">
              {text[language].title}
            </h2>
            <div className="space-y-6 text-[#5d4e3e] leading-relaxed">
              <p className="text-lg font-light">
                {text[language].paragraph1}
              </p>
              <p className="text-lg font-light">
                {text[language].paragraph2}
              </p>
              <p className="text-lg font-light">
                {text[language].paragraph3}
              </p>
            </div>
            
            {/* Decorative element */}
            <div className="mt-12 pt-8 border-t border-[#d4c5b0]/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-[#d4a574]" />
                <span className="text-xs tracking-widest text-[#8b7355] font-light">EST. 2018</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
