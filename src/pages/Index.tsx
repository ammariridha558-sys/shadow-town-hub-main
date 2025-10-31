import { useEffect } from 'react';
import { NavigationBar } from '@/components/autoecole/NavigationBar';
import { HeroCarousel } from '@/components/autoecole/HeroCarousel';
import { ServiceCard } from '@/components/autoecole/ServiceCard';
import { PricingCard } from '@/components/autoecole/PricingCard';
import { ContactSection } from '@/components/autoecole/ContactSection';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Index = () => {
  useEffect(() => {
    // Set default theme to light for auto-école
    document.documentElement.classList.remove('dark');
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'fr';
  }, []);

  const { ref: whyUsRef, isVisible: whyUsVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.2 });

  const services = [
    {
      title: 'Permis B',
      description: 'Formation complète pour obtenir votre permis de conduire',
      features: [
        '20h de conduite minimum',
        'Code de la route inclus',
        'Moniteurs diplômés d\'État',
        'Véhicules récents et équipés',
        'Taux de réussite 85%',
      ],
    },
    {
      title: 'Conduite Accompagnée (AAC)',
      description: 'Apprenez dès 15 ans avec un accompagnateur',
      features: [
        'Formation précoce dès 15 ans',
        '3000 km d\'expérience',
        'Réduction assurance jeune conducteur',
        'Meilleur taux de réussite',
        'Suivi personnalisé',
      ],
    },
    {
      title: 'Permis Moto',
      description: 'Formations A1, A2 et A pour tous les niveaux',
      features: [
        'Équipements fournis',
        'Piste privée disponible',
        'Formation plateau et circulation',
        'Motos adaptées à tous',
        'Stages accélérés possibles',
      ],
    },
  ];

  const pricingPlans = [
    {
      title: 'Forfait Code',
      price: '299€',
      features: [
        'Accès illimité à la salle de code',
        'Tests en ligne',
        'Application mobile',
        'Suivi personnalisé',
        'Présentation à l\'examen',
      ],
    },
    {
      title: 'Forfait 20h',
      price: '1 190€',
      highlighted: true,
      features: [
        'Code de la route inclus',
        '20h de conduite',
        'Évaluation de départ',
        'Livret d\'apprentissage',
        'Présentation aux examens',
        'Frais d\'inscription inclus',
      ],
    },
    {
      title: 'Conduite Accompagnée',
      price: '1 490€',
      features: [
        'Formation initiale 20h',
        'Rendez-vous pédagogiques',
        'Suivi sur 3000 km',
        'Code inclus',
        'Livret d\'apprentissage',
        'Présentation aux examens',
      ],
    },
  ];

  const stats = [
    { value: '85%', label: 'Taux de réussite' },
    { value: '15+', label: 'Années d\'expérience' },
    { value: '2000+', label: 'Élèves formés' },
    { value: '10', label: 'Moniteurs diplômés' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      
      <main>
        {/* Hero Section */}
        <section id="accueil" className="pt-20">
          <HeroCarousel />
        </section>

        {/* Why Choose Us Section */}
        <section id="apropos" className="py-20 section-pattern">
          <div className="container mx-auto px-4">
            <div
              ref={whyUsRef}
              className={`text-center mb-16 transition-all duration-700 ${
                whyUsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Pourquoi nous choisir ?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Une auto-école de confiance à Saint-Étienne avec des moniteurs expérimentés
                et un taux de réussite exceptionnel.
              </p>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`text-center transition-all duration-700 ${
                    statsVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="formations" className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Nos Formations
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Des formations adaptées à tous les profils et tous les âges
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  {...service}
                  delay={index * 100}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="tarifs" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Nos Tarifs
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Des forfaits transparents et adaptés à votre budget
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <PricingCard
                  key={index}
                  {...plan}
                  delay={index * 100}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">AE</span>
                </div>
                <div>
                  <div className="font-bold text-lg">Auto-École</div>
                  <div className="text-xs opacity-70">Saint-Étienne</div>
                </div>
              </div>
              <p className="text-sm opacity-70">
                Votre partenaire de confiance pour obtenir votre permis de conduire.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Formations</h3>
              <ul className="space-y-2 text-sm opacity-70">
                <li>Permis B</li>
                <li>Conduite Accompagnée</li>
                <li>Permis Moto</li>
                <li>Code en ligne</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Liens Utiles</h3>
              <ul className="space-y-2 text-sm opacity-70">
                <li>À propos</li>
                <li>Nos moniteurs</li>
                <li>Témoignages</li>
                <li>FAQ</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm opacity-70">
                <li>04 77 12 34 56</li>
                <li>contact@autoecole-saintetienne.fr</li>
                <li>42 Rue de la République</li>
                <li>42000 Saint-Étienne</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-70">
            <p>&copy; 2025 Auto-École Saint-Étienne. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
