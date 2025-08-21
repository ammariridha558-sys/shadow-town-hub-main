import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/hooks/use-toast';
import { Shield, Truck, Scale, ArrowLeft, ArrowRight } from 'lucide-react';

const ApplicationForm = () => {
  const { department } = useParams();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    discordId: '',
    steamId: '',
    experience: '',
    availability: '',
    motivation: '',
    roleplayScenario: '',
    additionalInfo: ''
  });

  const departments = {
    police: {
      title: isRTL ? 'الشرطة' : 'Police Department',
      icon: Shield,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10'
    },
    ems: {
      title: isRTL ? 'الإسعاف' : 'EMS Department',
      icon: Truck,
      color: 'text-red-400',
      bgColor: 'bg-red-400/10'
    },
    doj: {
      title: isRTL ? 'وزارة العدل' : 'Department of Justice',
      icon: Scale,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10'
    }
  };

  const currentDept = departments[department as keyof typeof departments];

  if (!currentDept) {
    return <Navigate to="/applications" replace />;
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    // Simulate form submission
    toast({
      title: isRTL ? 'تم إرسال الطلب' : 'Application Submitted',
      description: isRTL 
        ? 'تم إرسال طلبك بنجاح. سيتم الرد عليك قريباً.' 
        : 'Your application has been submitted successfully. You will hear back soon.',
    });
    
    // Reset form
    setFormData({
      fullName: '',
      age: '',
      discordId: '',
      steamId: '',
      experience: '',
      availability: '',
      motivation: '',
      roleplayScenario: '',
      additionalInfo: ''
    });
    setStep(1);
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const getStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">
              {isRTL ? 'المعلومات الشخصية' : 'Personal Information'}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">
                  {isRTL ? 'الاسم الكامل' : 'Full Name'}
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder={isRTL ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                />
              </div>
              
              <div>
                <Label htmlFor="age">
                  {isRTL ? 'العمر' : 'Age'}
                </Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  placeholder={isRTL ? 'أدخل عمرك' : 'Enter your age'}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="discordId">
                  {isRTL ? 'معرف ديسكورد' : 'Discord ID'}
                </Label>
                <Input
                  id="discordId"
                  value={formData.discordId}
                  onChange={(e) => handleInputChange('discordId', e.target.value)}
                  placeholder="username#1234"
                />
              </div>
              
              <div>
                <Label htmlFor="steamId">
                  {isRTL ? 'معرف ستيم' : 'Steam ID'}
                </Label>
                <Input
                  id="steamId"
                  value={formData.steamId}
                  onChange={(e) => handleInputChange('steamId', e.target.value)}
                  placeholder="steam:11000010xxxxxxx"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">
              {isRTL ? 'الخبرة والتوفر' : 'Experience & Availability'}
            </h3>
            
            <div>
              <Label htmlFor="experience">
                {isRTL ? 'الخبرة السابقة في FiveM' : 'Previous FiveM Experience'}
              </Label>
              <Textarea
                id="experience"
                value={formData.experience}
                onChange={(e) => handleInputChange('experience', e.target.value)}
                placeholder={isRTL 
                  ? 'اذكر خبرتك السابقة في سيرفرات FiveM...' 
                  : 'Describe your previous FiveM server experience...'
                }
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="availability">
                {isRTL ? 'أوقات التوفر' : 'Availability'}
              </Label>
              <Select onValueChange={(value) => handleInputChange('availability', value)}>
                <SelectTrigger>
                  <SelectValue placeholder={isRTL ? 'اختر أوقات توفرك' : 'Select your availability'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">
                    {isRTL ? 'صباحاً (6 ص - 12 ظ)' : 'Morning (6 AM - 12 PM)'}
                  </SelectItem>
                  <SelectItem value="afternoon">
                    {isRTL ? 'بعد الظهر (12 ظ - 6 م)' : 'Afternoon (12 PM - 6 PM)'}
                  </SelectItem>
                  <SelectItem value="evening">
                    {isRTL ? 'مساءً (6 م - 12 ص)' : 'Evening (6 PM - 12 AM)'}
                  </SelectItem>
                  <SelectItem value="night">
                    {isRTL ? 'ليلاً (12 ص - 6 ص)' : 'Night (12 AM - 6 AM)'}
                  </SelectItem>
                  <SelectItem value="flexible">
                    {isRTL ? 'مرن - جميع الأوقات' : 'Flexible - All times'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">
              {isRTL ? 'الأسئلة التخصصية' : 'Department Specific Questions'}
            </h3>
            
            <div>
              <Label htmlFor="motivation">
                {isRTL 
                  ? `لماذا تريد الانضمام إلى ${currentDept.title}؟` 
                  : `Why do you want to join the ${currentDept.title}?`
                }
              </Label>
              <Textarea
                id="motivation"
                value={formData.motivation}
                onChange={(e) => handleInputChange('motivation', e.target.value)}
                placeholder={isRTL 
                  ? 'اشرح دوافعك للانضمام...' 
                  : 'Explain your motivation to join...'
                }
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="roleplayScenario">
                {isRTL ? 'سيناريو رول بلاي' : 'Roleplay Scenario'}
              </Label>
              <Textarea
                id="roleplayScenario"
                value={formData.roleplayScenario}
                onChange={(e) => handleInputChange('roleplayScenario', e.target.value)}
                placeholder={isRTL 
                  ? 'اكتب سيناريو رول بلاي مناسب لهذا القطاع...' 
                  : 'Write a roleplay scenario appropriate for this department...'
                }
                rows={5}
              />
            </div>

            <div>
              <Label htmlFor="additionalInfo">
                {isRTL ? 'معلومات إضافية' : 'Additional Information'}
              </Label>
              <Textarea
                id="additionalInfo"
                value={formData.additionalInfo}
                onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                placeholder={isRTL 
                  ? 'أي معلومات إضافية تريد إضافتها...' 
                  : 'Any additional information you want to add...'
                }
                rows={3}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          
          {/* Department Header */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className={`p-3 rounded-2xl ${currentDept.bgColor}`}>
                <currentDept.icon className={`w-8 h-8 ${currentDept.color}`} />
              </div>
              <h1 className="text-3xl font-bold">{currentDept.title}</h1>
            </div>
            <p className="text-muted-foreground">
              {isRTL ? 'املأ النموذج بعناية' : 'Fill out the form carefully'}
            </p>
          </div>

          <Card className="card-shadow-town">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  {isRTL ? `الخطوة ${step} من 3` : `Step ${step} of 3`}
                </CardTitle>
                <div className="flex gap-2">
                  {[1, 2, 3].map((num) => (
                    <div
                      key={num}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        num <= step 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              {getStepContent()}
              
              <div className="flex justify-between items-center mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={step === 1}
                  className={isRTL ? "flex-row-reverse" : ""}
                >
                  {isRTL ? <ArrowRight className="w-4 h-4 mr-2" /> : <ArrowLeft className="w-4 h-4 mr-2" />}
                  {isRTL ? 'التالي' : 'Previous'}
                </Button>
                
                {step < 3 ? (
                  <Button
                    onClick={nextStep}
                    className={`btn-shadow-town ${isRTL ? "flex-row-reverse" : ""}`}
                  >
                    {isRTL ? 'السابق' : 'Next'}
                    {isRTL ? <ArrowLeft className="w-4 h-4 ml-2" /> : <ArrowRight className="w-4 h-4 ml-2" />}
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="btn-shadow-town"
                  >
                    {isRTL ? 'إرسال الطلب' : 'Submit Application'}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ApplicationForm;