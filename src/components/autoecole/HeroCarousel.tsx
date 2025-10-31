import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'Permis B',
    subtitle: 'Votre liberté commence ici',
    description: 'Formation complète avec des moniteurs diplômés et expérimentés. Taux de réussite de 85%.',
    cta: 'Réserver une leçon',
    image: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
  },
  {
    id: 2,
    title: 'Conduite Accompagnée (AAC)',
    subtitle: 'Apprenez en toute confiance',
    description: 'Dès 15 ans, commencez votre formation avec un accompagnateur. Économisez sur votre assurance.',
    cta: 'En savoir plus',
    image: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
  },
  {
    id: 3,
    title: 'Permis Moto',
    subtitle: 'La route en deux roues',
    description: 'Formation A1, A2 et A. Équipements fournis, piste privée disponible.',
    cta: 'Découvrir nos offres',
    image: 'linear-gradient(135deg, #0891b2 0%, #0e7490 100%)',
  },
];

export const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <div className="relative h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-500 ease-out ${
            index === currentSlide
              ? 'opacity-100 translate-x-0'
              : index < currentSlide
              ? 'opacity-0 -translate-x-full'
              : 'opacity-0 translate-x-full'
          }`}
          style={{ background: slide.image }}
        >
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl text-white">
              <h1 
                className={`text-5xl md:text-6xl font-bold mb-4 transition-all duration-700 delay-100 ${
                  index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {slide.title}
              </h1>
              <p 
                className={`text-2xl md:text-3xl mb-4 transition-all duration-700 delay-200 ${
                  index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {slide.subtitle}
              </p>
              <p 
                className={`text-lg md:text-xl mb-8 opacity-90 transition-all duration-700 delay-300 ${
                  index === currentSlide ? 'opacity-90 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {slide.description}
              </p>
              <Button
                size="lg"
                className={`btn-accent text-lg transition-all duration-700 delay-400 ${
                  index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {slide.cta}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-12 h-3 bg-white'
                : 'w-3 h-3 bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
