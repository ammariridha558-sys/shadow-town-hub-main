import { Shield, Users, Headphones, Gamepad2, Crown, Zap } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

export function WhyChooseUs() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Gamepad2,
      title: t('whyUs.feature1.title'),
      description: t('whyUs.feature1.desc'),
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: t('whyUs.feature2.title'),
      description: t('whyUs.feature2.desc'),
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Headphones,
      title: t('whyUs.feature3.title'),
      description: t('whyUs.feature3.desc'),
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t('whyUs.title')}
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group card-glow text-center hover:scale-105 transform transition-all duration-500"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative mb-6">
                <div className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-2xl group-hover:shadow-[var(--shadow-glow)] transition-all duration-300`}>
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                
                {/* Floating particles effect */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300" />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                {feature.description}
              </p>

              {/* Hover effect line */}
              <div className="w-0 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-6 group-hover:w-16 transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Additional stats section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
          {[
            { icon: Shield, label: 'سنوات الخبرة', value: '5+', color: 'text-blue-400' },
            { icon: Users, label: 'لاعب نشط', value: '2000+', color: 'text-green-400' },
            { icon: Crown, label: 'تحديث شهري', value: '100%', color: 'text-yellow-400' },
            { icon: Zap, label: 'وقت التشغيل', value: '99.9%', color: 'text-purple-400' }
          ].map((stat, index) => (
            <div key={index} className="text-center card-shadow-town p-6 hover:scale-105 transition-transform duration-300">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-secondary/20 mb-4 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}