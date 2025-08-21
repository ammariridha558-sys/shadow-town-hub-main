import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';
import { Shield, Truck, Scale, Clock } from 'lucide-react';

const Applications = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const departments = [
    {
      id: 'police',
      title: isRTL ? 'الشرطة' : 'Police Department',
      description: isRTL ? 'انضم إلى شرطة شادو تاون وحافظ على الأمن والنظام في المدينة' : 'Join the police force and maintain law and order in the city',
      icon: Shield,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      isOpen: true,
      openDate: isRTL ? 'مفتوح الآن' : 'Open Now'
    },
    {
      id: 'ems',
      title: isRTL ? 'الإسعاف' : 'EMS Department', 
      description: isRTL ? 'انقذ الأرواح وقدم المساعدة الطبية للمواطنين' : 'Save lives and provide medical assistance to citizens',
      icon: Truck,
      color: 'text-red-400',
      bgColor: 'bg-red-400/10',
      isOpen: false,
      openDate: isRTL ? 'يفتح 15 يناير' : 'Opens Jan 15'
    },
    {
      id: 'doj',
      title: isRTL ? 'وزارة العدل' : 'Department of Justice',
      description: isRTL ? 'كن جزءاً من النظام القضائي وأحكم بالعدل' : 'Be part of the judicial system and rule with justice',
      icon: Scale,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
      isOpen: false,
      openDate: isRTL ? 'يفتح 20 يناير' : 'Opens Jan 20'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Banner */}
      <div className="relative h-64 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 flex items-center justify-center overflow-hidden">
        <img 
          src="/lovable-uploads/7cb1de15-2197-40b6-8969-859e1062daf0.png" 
          alt="Applications Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 to-background/60" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-glow">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {isRTL ? 'التقديمات' : 'Applications'}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mt-4">
            {isRTL ? 'انضم إلى فريق العمل المتميز' : 'Join our exceptional team'}
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Notice */}
          <div className="mb-8 p-6 rounded-2xl bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-semibold text-primary">
                {isRTL ? 'إشعار هام' : 'Important Notice'}
              </h3>
            </div>
            <p className="text-muted-foreground">
              {isRTL 
                ? 'التقديمات تفتح وتغلق حسب احتياجات السيرفر. تأكد من قراءة القوانين قبل التقديم.'
                : 'Applications open and close based on server needs. Make sure to read the rules before applying.'
              }
            </p>
          </div>

          {/* Departments */}
          <div className="grid gap-6">
            {departments.map((dept) => (
              <Card key={dept.id} className="card-shadow-town overflow-hidden">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl ${dept.bgColor}`}>
                        <dept.icon className={`w-8 h-8 ${dept.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{dept.title}</CardTitle>
                        <CardDescription className="text-base mt-1">
                          {dept.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge 
                        variant={dept.isOpen ? "default" : "secondary"}
                        className={dept.isOpen ? "bg-green-500/20 text-green-400 border-green-500/30" : ""}
                      >
                        {dept.isOpen ? (isRTL ? 'مفتوح' : 'Open') : (isRTL ? 'مغلق' : 'Closed')}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {dept.openDate}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      {isRTL 
                        ? 'اقرأ المتطلبات بعناية قبل التقديم' 
                        : 'Read requirements carefully before applying'
                      }
                    </div>
                    <Button 
                      disabled={!dept.isOpen}
                      onClick={() => window.location.href = `/applications/${dept.id}`}
                      className={dept.isOpen ? "btn-shadow-town" : ""}
                    >
                      {isRTL ? 'التقديم الآن' : 'Apply Now'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-semibold mb-4">
              {isRTL ? 'معلومات إضافية' : 'Additional Information'}
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="card-glow text-center">
                <h4 className="font-semibold text-primary mb-2">
                  {isRTL ? 'المتطلبات العامة' : 'General Requirements'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {isRTL 
                    ? 'عمر 16+ سنة، ميكروفون واضح، إنترنت مستقر'
                    : '16+ years old, clear microphone, stable internet'
                  }
                </p>
              </div>
              <div className="card-glow text-center">
                <h4 className="font-semibold text-primary mb-2">
                  {isRTL ? 'مدة الرد' : 'Response Time'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {isRTL 
                    ? 'سيتم الرد خلال 3-7 أيام عمل'
                    : 'Response within 3-7 business days'
                  }
                </p>
              </div>
              <div className="card-glow text-center">
                <h4 className="font-semibold text-primary mb-2">
                  {isRTL ? 'التدريب' : 'Training'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {isRTL 
                    ? 'تدريب شامل للمقبولين قبل البدء'
                    : 'Comprehensive training for accepted applicants'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Applications;