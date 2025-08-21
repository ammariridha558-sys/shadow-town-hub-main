import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';

export function ServerGallery() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [currentImage, setCurrentImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Placeholder images - these would come from admin settings
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=500&fit=crop',
      alt: 'مشهد من داخل المدينة',
      title: 'وسط المدينة'
    },
    {
      src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=500&fit=crop',
      alt: 'محطة الشرطة',
      title: 'محطة الشرطة'
    },
    {
      src: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=500&fit=crop',
      alt: 'الميناء',
      title: 'منطقة الميناء'
    },
    {
      src: 'https://ibb.co/d4zp0gv6"><img src="https://i.ibb.co/YBqd7ZS8/Capture-d-cran-2025-08-08-040620.png',
      alt: 'منطقة سكنية',
      title: 'الأحياء السكنية'
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const openModal = (index: number) => {
    setCurrentImage(index);
    setIsModalOpen(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t('gallery.title')}
            </span>
          </h2>
        </div>

        {/* Main Gallery Display */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative group rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={images[currentImage].src}
              alt={images[currentImage].alt}
              className="w-full h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{images[currentImage].title}</h3>
                <p className="text-white/80">{images[currentImage].alt}</p>
              </div>
              
              <button
                onClick={() => openModal(currentImage)}
                className="absolute top-6 right-6 p-3 bg-white/20 backdrop-blur-sm rounded-2xl hover:bg-white/30 transition-colors"
              >
                <ZoomIn className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'right-4' : 'left-4'} p-3 bg-black/40 backdrop-blur-sm rounded-2xl hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100`}
            >
              {isRTL ? <ChevronRight className="w-6 h-6 text-white" /> : <ChevronLeft className="w-6 h-6 text-white" />}
            </button>

            <button
              onClick={nextImage}
              className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'left-4' : 'right-4'} p-3 bg-black/40 backdrop-blur-sm rounded-2xl hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100`}
            >
              {isRTL ? <ChevronLeft className="w-6 h-6 text-white" /> : <ChevronRight className="w-6 h-6 text-white" />}
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/40 backdrop-blur-sm rounded-full text-white text-sm">
              {currentImage + 1} / {images.length}
            </div>
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center space-x-4 rtl:space-x-reverse">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`relative w-20 h-20 rounded-2xl overflow-hidden transition-all duration-300 ${
                currentImage === index 
                  ? 'ring-4 ring-primary scale-110 shadow-[var(--shadow-glow)]' 
                  : 'opacity-60 hover:opacity-100 hover:scale-105'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Auto-scroll indicator */}
        <div className="flex justify-center mt-8 space-x-2 rtl:space-x-reverse">
          {images.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentImage === index ? 'bg-primary w-8' : 'bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Modal for full-screen view */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
            
            <img
              src={images[currentImage].src}
              alt={images[currentImage].alt}
              className="w-full h-auto rounded-3xl shadow-2xl"
            />
            
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-xl font-bold">{images[currentImage].title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}