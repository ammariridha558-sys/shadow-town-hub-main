import { 
  MessageCircle, 
  Youtube, 
  Music,
  Mail,
  MapPin,
  Clock,
  ExternalLink
} from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';

export function Footer() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const quickLinks = [
    { label: t('header.home'), href: '/' },
    { label: t('header.rules'), href: '/rules' },
    { label: t('header.store'), href: '/store' },
    { label: t('header.applications'), href: '/applications' },
  ];

  const communityLinks = [
    { label: 'Discord', href: 'https://discord.gg/shadowtown', icon: MessageCircle },
    { label: 'YouTube', href: 'https://youtube.com/@shadowtown', icon: Youtube },
    { label: 'TikTok', href: 'https://tiktok.com/@shadowtown', icon: Music },
  ];

  const supportLinks = [
    { label: t('header.support'), href: '/support' },
    { label: t('header.news'), href: '/news' },
    { label: 'تواصل معنا', href: '/contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-card to-secondary/20 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                ST
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">Shadow Town</div>
                <div className="text-sm text-muted-foreground">FiveM Roleplay</div>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {isRTL 
                ? 'أفضل تجربة FiveM في الشرق الأوسط مع مجتمع عربي نشط ومتفاعل على مدار الساعة.'
                : 'The best FiveM experience in the Middle East with an active Arabic community 24/7.'
              }
            </p>

            {/* Server Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 rtl:space-x-reverse text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>connect shadowtown.me</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse text-muted-foreground">
                <Clock className="w-4 h-4 text-primary" />
                <span>{isRTL ? 'متاح 24/7' : 'Available 24/7'}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center space-x-2 rtl:space-x-reverse group"
                  >
                    <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">
              {t('footer.community')}
            </h3>
            <ul className="space-y-3">
              {communityLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center space-x-3 rtl:space-x-reverse group"
                  >
                    <link.icon className="w-4 h-4" />
                    <span>{link.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">
              {t('footer.support')}
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center space-x-2 rtl:space-x-reverse group"
                  >
                    <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="mt-6 p-4 bg-secondary/20 rounded-2xl">
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground mb-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>support@shadowtown.me</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {isRTL ? 'للدعم الفني والاستفسارات' : 'For technical support and inquiries'}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2024 {t('footer.copyright')}
            </div>
            
            <div className="flex items-center space-x-6 rtl:space-x-reverse">
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-muted-foreground">{t('hero.online')}</span>
                <span className="text-primary font-semibold">127 {isRTL ? 'لاعب' : 'Players'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
    </footer>
  );
}