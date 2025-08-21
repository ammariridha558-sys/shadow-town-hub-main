import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ShoppingCart, User, Mail, MessageSquare, CreditCard, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/contexts/CartContext';
import { supabase } from '@/lib/supabase';

interface CheckoutFormData {
  name: string;
  email: string;
  discordId: string;
  couponCode?: string;
}

export default function Checkout() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { toast } = useToast();
  const { cart, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState<CheckoutFormData>({
    name: '',
    email: '',
    discordId: '',
    couponCode: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: keyof CheckoutFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDiscordOAuth = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'discord',
        options: {
          redirectTo: `${window.location.origin}/checkout?discord=connected`
        }
      });
      
      if (error) throw error;
      
      toast({
        title: isRTL ? 'تم ربط الديسكورد' : 'Discord Connected',
        description: isRTL ? 'تم ربط حساب الديسكورد بنجاح' : 'Discord account connected successfully',
      });
    } catch (error) {
      console.error('Discord OAuth error:', error);
      toast({
        title: isRTL ? 'خطأ في الربط' : 'Connection Error',
        description: isRTL ? 'فشل في ربط حساب الديسكورد' : 'Failed to connect Discord account',
        variant: 'destructive'
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      toast({
        title: isRTL ? 'بيانات ناقصة' : 'Missing Information',
        description: isRTL ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill in all required fields',
        variant: 'destructive'
      });
      return;
    }

    if (cart.length === 0) {
      toast({
        title: isRTL ? 'السلة فارغة' : 'Empty Cart',
        description: isRTL ? 'لا توجد منتجات في السلة' : 'No products in cart',
        variant: 'destructive'
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Create Stripe checkout session
      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: {
          items: cart.map(item => ({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity,
            category: item.category,
            metadata: item.metadata
          })),
          customerData: formData,
          total: getTotalPrice(),
          currency: 'EUR'
        }
      });

      if (error) throw error;

      if (data?.url) {
        // Open Stripe checkout in a new tab
        window.open(data.url, '_blank');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast({
        title: isRTL ? 'خطأ في الدفع' : 'Payment Error',
        description: isRTL ? 'فشل في بدء عملية الدفع' : 'Failed to start payment process',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <div className="card-glow max-w-md mx-auto p-8">
              <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">
                {isRTL ? 'السلة فارغة' : 'Cart is Empty'}
              </h2>
              <p className="text-muted-foreground mb-6">
                {isRTL ? 'لا توجد منتجات في سلة التسوق' : 'No products in your shopping cart'}
              </p>
              <Button 
                onClick={() => window.location.href = '/store'}
                className="btn-shadow-town"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {isRTL ? 'العودة للمتجر' : 'Back to Store'}
              </Button>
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
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {isRTL ? 'إتمام الشراء' : 'Checkout'}
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {isRTL 
                ? 'أكمل بياناتك لإتمام عملية الشراء'
                : 'Complete your information to finish your purchase'
              }
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Checkout Form */}
            <div className="card-glow p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <User className="w-6 h-6 mr-3" />
                {isRTL ? 'معلومات العميل' : 'Customer Information'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium">
                    {isRTL ? 'الاسم الكامل' : 'Full Name'} *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="mt-2"
                    placeholder={isRTL ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium">
                    {isRTL ? 'البريد الإلكتروني' : 'Email Address'} *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="mt-2"
                    placeholder={isRTL ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                    required
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">
                    {isRTL ? 'ربط الديسكورد' : 'Discord Connection'}
                  </Label>
                  
                  <div className="space-y-3">
                    <Button
                      type="button"
                      onClick={handleDiscordOAuth}
                      className="w-full btn-ghost-glow"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      {isRTL ? 'ربط مع الديسكورد' : 'Connect with Discord'}
                    </Button>
                    
                    <div className="text-center text-sm text-muted-foreground">
                      {isRTL ? 'أو' : 'OR'}
                    </div>
                    
                    <Input
                      type="text"
                      value={formData.discordId}
                      onChange={(e) => handleInputChange('discordId', e.target.value)}
                      placeholder={isRTL ? 'أدخل Discord ID يدوياً' : 'Enter Discord ID manually'}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="coupon" className="text-sm font-medium">
                    {isRTL ? 'كود الخصم (اختياري)' : 'Coupon Code (Optional)'}
                  </Label>
                  <Input
                    id="coupon"
                    type="text"
                    value={formData.couponCode}
                    onChange={(e) => handleInputChange('couponCode', e.target.value)}
                    className="mt-2"
                    placeholder={isRTL ? 'أدخل كود الخصم' : 'Enter coupon code'}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-shadow-town text-lg py-6"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  {isLoading 
                    ? (isRTL ? 'جارٍ الدفع...' : 'Processing...')
                    : (isRTL ? `ادفع €${getTotalPrice()}` : `Pay €${getTotalPrice()}`)
                  }
                </Button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="card-glow p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <ShoppingCart className="w-6 h-6 mr-3" />
                {isRTL ? 'ملخص الطلب' : 'Order Summary'}
              </h2>
              
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 rtl:space-x-reverse border-b border-border pb-4">
                    <img
                      src={item.image}
                      alt={isRTL ? item.title : item.titleEn}
                      className="w-16 h-16 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">
                        {isRTL ? item.title : item.titleEn}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {isRTL ? 'الكمية' : 'Quantity'}: {item.quantity}
                      </p>
                      {item.metadata?.tierLevel && (
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold mt-1 ${
                          item.metadata.tierLevel === 'tier0' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black' :
                          item.metadata.tierLevel === 'tier1' ? 'bg-gradient-to-r from-purple-400 to-purple-600 text-white' :
                          item.metadata.tierLevel === 'tier2' ? 'bg-gradient-to-r from-blue-400 to-blue-600 text-white' :
                          item.metadata.tierLevel === 'tier3' ? 'bg-gradient-to-r from-green-400 to-green-600 text-white' :
                          'bg-gradient-to-r from-gray-400 to-gray-600 text-white'
                        }`}>
                          {item.metadata.tierLevel.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">€{item.price * item.quantity}</div>
                    </div>
                  </div>
                ))}
                
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>{isRTL ? 'المجموع' : 'Total'}</span>
                    <span className="text-primary">€{getTotalPrice()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}