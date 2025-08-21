import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CheckCircle, Home, ShoppingCart, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';
import { useCart } from '@/contexts/CartContext';

export default function PaymentSuccess() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { clearCart } = useCart();
  const [orderDetails, setOrderDetails] = useState<any>(null);

  useEffect(() => {
    // Clear cart after successful payment
    clearCart();
    
    // Get order details from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');
    
    if (sessionId) {
      // Here you would typically fetch order details from your backend
      setOrderDetails({
        sessionId,
        status: 'paid'
      });
    }
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="card-glow p-12 animate-fade-in">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-glow">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              
              <h1 className="text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                  {isRTL ? 'تم الدفع بنجاح!' : 'Payment Successful!'}
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8">
                {isRTL 
                  ? 'شكراً لك! تم إتمام عملية الشراء بنجاح. ستتلقى إيميل التأكيد قريباً.'
                  : 'Thank you! Your purchase has been completed successfully. You will receive a confirmation email shortly.'
                }
              </p>

              <div className="bg-card/50 rounded-2xl p-6 mb-8 border border-green-500/20">
                <h3 className="text-lg font-semibold mb-4 text-green-400">
                  {isRTL ? 'ماذا يحدث الآن؟' : 'What happens next?'}
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>
                      {isRTL 
                        ? 'ستتلقى رسالة تأكيد على بريدك الإلكتروني'
                        : 'You will receive a confirmation email'
                      }
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>
                      {isRTL 
                        ? 'سيتم منحك الرتبة المناسبة في الديسكورد تلقائياً'
                        : 'You will be automatically granted the appropriate Discord role'
                      }
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span>
                      {isRTL 
                        ? 'ستكون المميزات متاحة في السيرفر خلال دقائق'
                        : 'Features will be available in the server within minutes'
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => window.location.href = '/'}
                  className="btn-shadow-town"
                >
                  <Home className="w-4 h-4 mr-2" />
                  {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
                </Button>
                
                <Button 
                  onClick={() => window.location.href = '/store'}
                  variant="outline"
                  className="btn-ghost-glow"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {isRTL ? 'متابعة التسوق' : 'Continue Shopping'}
                </Button>
                
                <Button 
                  onClick={() => window.open('https://discord.gg/shadowtown', '_blank')}
                  variant="outline"
                  className="btn-ghost-glow"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  {isRTL ? 'ادخل الديسكورد' : 'Join Discord'}
                </Button>
              </div>

              {orderDetails && (
                <div className="mt-8 p-4 bg-card/30 rounded-xl">
                  <p className="text-xs text-muted-foreground">
                    {isRTL ? 'رقم الطلب' : 'Order ID'}: {orderDetails.sessionId}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}