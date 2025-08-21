import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Copy, 
  Globe, 
  Menu, 
  X, 
  Users, 
  Search,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useTranslation } from '@/hooks/useTranslation';
import { useToast } from '@/hooks/use-toast';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, toggleLanguage, isRTL } = useLanguage();
  const { t } = useTranslation();
  const { toast } = useToast();

  const copyServerIP = async () => {
    const serverIP = 'connect 194.5.65.25'; // This should come from settings
    try {
      await navigator.clipboard.writeText(serverIP);
      toast({
        title: t('common.success'),
        description: isRTL ? 'تم نسخ عنوان IP بنجاح' : 'Server IP copied successfully',
      });
    } catch (err) {
      toast({
        title: t('common.error'),
        description: isRTL ? 'فشل في نسخ عنوان IP' : 'Failed to copy server IP',
        variant: 'destructive'
      });
    }
  };

  const joinDiscord = () => {
    window.open('https://discord.gg/st-h', '_blank');
  };

  const navItems = [
    { key: 'home', href: '/', label: isRTL ? 'الرئيسية' : 'Home' },
    { key: 'rules', href: '/rules', label: isRTL ? 'القوانين' : 'Rules' },
    { key: 'store', href: '/store', label: isRTL ? 'المتجر' : 'Store' },
    { key: 'applications', href: '/applications', label: isRTL ? 'التقديمات' : 'Applications' },
    { key: 'support', href: '/support', label: isRTL ? 'الدعم' : 'Support' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
                <img 
                  src="/lovable-uploads/8cdd1a4c-ec73-4056-ad3f-ee85477ca1ab.png" 
                  alt="Shadow Town Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-primary">Shadow Town</div>
                <div className="text-xs text-muted-foreground">سيرفر عربي</div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            {/* Player Count */}
            <div className="hidden md:flex items-center space-x-2 rtl:space-x-reverse bg-card px-3 py-2 rounded-xl">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold">127</span>
              <span className="text-xs text-muted-foreground">{t('hero.playersOnline')}</span>
            </div>

            {/* Copy IP Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={copyServerIP}
              className="hidden sm:flex items-center space-x-2 rtl:space-x-reverse"
            >
              <Copy className="w-4 h-4" />
              <span>{t('header.copyIP')}</span>
            </Button>

            {/* Discord Button */}
            <Button
              onClick={joinDiscord}
              className="btn-shadow-town hidden sm:flex items-center space-x-2 rtl:space-x-reverse"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{t('header.joinDiscord')}</span>
            </Button>

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center space-x-1 rtl:space-x-reverse"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-semibold">{language.toUpperCase()}</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-slide-up">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="px-4 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded-lg transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              
              {/* Mobile Action Buttons */}
              <div className="flex flex-col space-y-2 px-4 pt-2">
                <Button
                  variant="outline"
                  onClick={copyServerIP}
                  className="w-full justify-center"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  {t('header.copyIP')}
                </Button>
                <Button
                  onClick={joinDiscord}
                  className="btn-shadow-town w-full justify-center"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {t('header.joinDiscord')}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}