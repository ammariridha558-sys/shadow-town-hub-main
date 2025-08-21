import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Copy, 
  ExternalLink, 
  Play,
  Activity,
  Crown,
  ShoppingBag,
  FileText,
  Newspaper
} from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/hooks/use-toast';

export function Hero() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { toast } = useToast();
  const [serverStatus, setServerStatus] = useState<'online' | 'offline'>('online');
  const [playersOnline, setPlayersOnline] = useState(127);

  const copyServerIP = async () => {
    const serverIP = 'connect 194.5.65.25';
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

  const quickActions = [
    { icon: FileText, label: t('quickActions.rules'), href: '/rules', color: 'text-blue-400' },
    { icon: ShoppingBag, label: t('quickActions.store'), href: '/store', color: 'text-green-400' },
    { icon: Crown, label: isRTL ? 'التقديمات' : 'Applications', href: '/applications', color: 'text-yellow-400' },
    { icon: Users, label: isRTL ? 'الدعم' : 'Support', href: '/support', color: 'text-purple-400' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-animated-gradient hero-pattern overflow-hidden">
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/50 to-background/80" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          
          {/* Main Logo/Title */}
          <div className="space-y-6">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl animate-glow overflow-hidden">
                <img 
                  src="/lovable-uploads/55031c70-e46f-4781-a056-670b96826def.png" 
                  alt="Shadow Town Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-glow">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {t('hero.title')}
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto">
                {t('hero.subtitle')}
              </p>
            </div>
          </div>

          {/* Server Stats */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-8">
            {/* Players Online */}
            <div className="card-glow flex items-center space-x-4 rtl:space-x-reverse">
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-primary">
                <Users className="w-6 h-6" />
                <span className="text-3xl font-bold">{playersOnline}</span>
              </div>
              <span className="text-muted-foreground">{t('hero.playersOnline')}</span>
            </div>

            {/* Server Status */}
            <div className="card-glow flex items-center space-x-4 rtl:space-x-reverse">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Activity className="w-6 h-6 text-green-400" />
                <span className="text-lg font-semibold">{t('hero.serverStatus')}</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                serverStatus === 'online' ? 'status-online' : 'status-offline'
              }`}>
                {serverStatus === 'online' ? t('hero.online') : t('hero.offline')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-4">
            <Button
              onClick={copyServerIP}
              size="lg"
              className="btn-ghost-glow text-lg px-8 py-4 w-full sm:w-auto"
            >
              <Copy className="w-5 h-5 mr-3" />
              {t('header.copyIP')}
            </Button>
            
            <Button
              onClick={joinDiscord}
              size="lg"
              className="btn-shadow-town text-lg px-8 py-4 w-full sm:w-auto"
            >
              <ExternalLink className="w-5 h-5 mr-3" />
              {t('header.joinDiscord')}
            </Button>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
            {quickActions.map((action, index) => (
              <a
                key={index}
                href={action.href}
                className="group card-shadow-town hover:scale-105 transition-all duration-300 text-center"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className={`p-4 rounded-2xl bg-secondary/20 group-hover:bg-secondary/40 transition-colors ${action.color}`}>
                    <action.icon className="w-8 h-8" />
                  </div>
                  <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {action.label}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/5 rounded-full blur-lg animate-bounce" />
    </section>
  );
}