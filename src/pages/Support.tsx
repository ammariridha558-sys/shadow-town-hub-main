import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/hooks/use-toast';
import { Mail, MessageSquare, HelpCircle, FileText, Users, CreditCard } from 'lucide-react';

const Support = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { toast } = useToast();
  const [selectedMethod, setSelectedMethod] = useState<'email' | 'ticket' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    priority: '',
    message: '',
    contactPreference: ''
  });

  const categories = [
    { value: 'technical', label: isRTL ? 'مشكلة تقنية' : 'Technical Issue', icon: HelpCircle },
    { value: 'account', label: isRTL ? 'مشكلة في الحساب' : 'Account Issue', icon: Users },
    { value: 'payment', label: isRTL ? 'مشكلة في الدفع' : 'Payment Issue', icon: CreditCard },
    { value: 'rules', label: isRTL ? 'استفسار عن القوانين' : 'Rules Inquiry', icon: FileText },
    { value: 'other', label: isRTL ? 'أخرى' : 'Other', icon: MessageSquare }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedMethod === 'email') {
      // Simulate email sending
      toast({
        title: isRTL ? 'تم إرسال الإيميل' : 'Email Sent',
        description: isRTL 
          ? 'تم إرسال رسالتك عبر الإيميل. سنرد عليك قريباً.' 
          : 'Your email has been sent. We will get back to you soon.',
      });
    } else {
      // Simulate ticket creation
      const ticketId = Math.random().toString(36).substr(2, 8).toUpperCase();
      toast({
        title: isRTL ? 'تم إنشاء التذكرة' : 'Ticket Created',
        description: isRTL 
          ? `تم إنشاء تذكرة الدعم #${ticketId}. تحقق من ديسكورد للمتابعة.`
          : `Support ticket #${ticketId} has been created. Check Discord for updates.`,
      });
    }

    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      category: '',
      priority: '',
      message: '',
      contactPreference: ''
    });
    setSelectedMethod(null);
  };

  if (!selectedMethod) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-6xl font-bold text-glow mb-4">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {isRTL ? 'الدعم الفني' : 'Support Center'}
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                {isRTL ? 'كيف يمكننا مساعدتك اليوم؟' : 'How can we help you today?'}
              </p>
            </div>

            {/* Support Options */}
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* Email Support */}
              <Card 
                className="card-shadow-town cursor-pointer hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedMethod('email')}
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-blue-400" />
                  </div>
                  <CardTitle className="text-2xl">
                    {isRTL ? 'إرسال إيميل' : 'Send Email'}
                  </CardTitle>
                  <CardDescription>
                    {isRTL 
                      ? 'أرسل رسالة مفصلة عبر الإيميل وسنرد عليك خلال 24 ساعة'
                      : 'Send a detailed message via email and we will respond within 24 hours'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button className="btn-ghost-glow w-full">
                    {isRTL ? 'اختيار هذا الخيار' : 'Choose This Option'}
                  </Button>
                </CardContent>
              </Card>

              {/* Ticket Support */}
              <Card 
                className="card-shadow-town cursor-pointer hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedMethod('ticket')}
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-8 h-8 text-green-400" />
                  </div>
                  <CardTitle className="text-2xl">
                    {isRTL ? 'فتح تذكرة' : 'Open Ticket'}
                  </CardTitle>
                  <CardDescription>
                    {isRTL 
                      ? 'افتح تذكرة دعم ستظهر في ديسكورد للمتابعة السريعة'
                      : 'Open a support ticket that will appear in Discord for quick follow-up'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button className="btn-shadow-town w-full">
                    {isRTL ? 'اختيار هذا الخيار' : 'Choose This Option'}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Quick Help */}
            <div className="mt-16">
              <h3 className="text-2xl font-semibold text-center mb-8">
                {isRTL ? 'مساعدة سريعة' : 'Quick Help'}
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="card-glow text-center">
                  <FileText className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">
                    {isRTL ? 'القوانين' : 'Server Rules'}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    {isRTL ? 'اقرأ قوانين السيرفر' : 'Read server rules'}
                  </p>
                  <Button variant="outline" size="sm" onClick={() => window.location.href = '/rules'}>
                    {isRTL ? 'عرض القوانين' : 'View Rules'}
                  </Button>
                </div>

                <div className="card-glow text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">
                    {isRTL ? 'ديسكورد' : 'Discord'}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    {isRTL ? 'انضم لمجتمعنا' : 'Join our community'}
                  </p>
                  <Button variant="outline" size="sm" onClick={() => window.open('https://discord.gg/shadowtown', '_blank')}>
                    {isRTL ? 'انضم للديسكورد' : 'Join Discord'}
                  </Button>
                </div>

                <div className="card-glow text-center">
                  <HelpCircle className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">
                    {isRTL ? 'الأسئلة الشائعة' : 'FAQ'}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    {isRTL ? 'إجابات للأسئلة الشائعة' : 'Common questions answered'}
                  </p>
                  <Button variant="outline" size="sm">
                    {isRTL ? 'عرض الأسئلة' : 'View FAQ'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-8">
            <Button 
              variant="outline" 
              onClick={() => setSelectedMethod(null)}
              className="mb-4"
            >
              {isRTL ? 'العودة' : 'Back'}
            </Button>
            <h1 className="text-3xl font-bold mb-2">
              {selectedMethod === 'email' 
                ? (isRTL ? 'إرسال إيميل' : 'Send Email')
                : (isRTL ? 'فتح تذكرة' : 'Open Ticket')
              }
            </h1>
            <p className="text-muted-foreground">
              {selectedMethod === 'email'
                ? (isRTL ? 'املأ النموذج وسنرد عليك عبر الإيميل' : 'Fill out the form and we will respond via email')
                : (isRTL ? 'املأ النموذج وستظهر التذكرة في ديسكورد' : 'Fill out the form and the ticket will appear in Discord')
              }
            </p>
          </div>

          <Card className="card-shadow-town">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Personal Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">
                      {isRTL ? 'الاسم' : 'Name'}
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder={isRTL ? 'أدخل اسمك' : 'Enter your name'}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">
                      {isRTL ? 'الإيميل' : 'Email'}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder={isRTL ? 'أدخل إيميلك' : 'Enter your email'}
                      required
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <Label htmlFor="subject">
                    {isRTL ? 'الموضوع' : 'Subject'}
                  </Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    placeholder={isRTL ? 'موضوع الرسالة' : 'Message subject'}
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <Label>
                    {isRTL ? 'نوع المشكلة' : 'Issue Category'}
                  </Label>
                  <Select onValueChange={(value) => handleInputChange('category', value)} required>
                    <SelectTrigger>
                      <SelectValue placeholder={isRTL ? 'اختر نوع المشكلة' : 'Select issue category'} />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Priority (for tickets only) */}
                {selectedMethod === 'ticket' && (
                  <div>
                    <Label>
                      {isRTL ? 'الأولوية' : 'Priority'}
                    </Label>
                    <Select onValueChange={(value) => handleInputChange('priority', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder={isRTL ? 'اختر الأولوية' : 'Select priority'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">
                          {isRTL ? 'منخفضة' : 'Low'}
                        </SelectItem>
                        <SelectItem value="medium">
                          {isRTL ? 'متوسطة' : 'Medium'}
                        </SelectItem>
                        <SelectItem value="high">
                          {isRTL ? 'عالية' : 'High'}
                        </SelectItem>
                        <SelectItem value="urgent">
                          {isRTL ? 'عاجلة' : 'Urgent'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Message */}
                <div>
                  <Label htmlFor="message">
                    {isRTL ? 'الرسالة' : 'Message'}
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder={isRTL ? 'اشرح مشكلتك بالتفصيل...' : 'Describe your issue in detail...'}
                    rows={5}
                    required
                  />
                </div>

                {/* Contact Preference */}
                <div>
                  <Label>
                    {isRTL ? 'طريقة التواصل المفضلة' : 'Preferred Contact Method'}
                  </Label>
                  <Select onValueChange={(value) => handleInputChange('contactPreference', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder={isRTL ? 'اختر طريقة التواصل' : 'Select contact method'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">
                        {isRTL ? 'الإيميل' : 'Email'}
                      </SelectItem>
                      <SelectItem value="discord">
                        {isRTL ? 'ديسكورد' : 'Discord'}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="btn-shadow-town w-full">
                  {selectedMethod === 'email' 
                    ? (isRTL ? 'إرسال الإيميل' : 'Send Email')
                    : (isRTL ? 'إنشاء التذكرة' : 'Create Ticket')
                  }
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Support;