import { useEffect } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { ServerGallery } from '@/components/ServerGallery';
import { Footer } from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Set default theme to dark and RTL
    document.documentElement.classList.add('dark');
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Welcome Banner */}
      <div className="relative h-32 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 flex items-center justify-center overflow-hidden">
        <img 
          src="/lovable-uploads/ad8312cc-6eec-488c-94b6-4b5c54280519.png" 
          alt="Welcome Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/70 to-background/50" />
      </div>
      
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <ServerGallery />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
