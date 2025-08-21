import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { XCircle, ArrowLeft, ShoppingCart, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';

export default function PaymentCancel() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="card-glow p-12 animate-fade-in">
              <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <XCircle className="w-12 h-12 text-white" />
              </div>
              
              <h1 className="text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                  {isRTL ? 'تم إلغاء الدفع' : 'Payment Cancelled'}
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8">
                {isRTL 
                  ? 'لم يتم إتمام عملية الدفع. يمكنك المحاولة مرة أخرى أو العودة للمتجر.'
                  : 'Payment was not completed. You can try again or return to the store.'
                }
              </p>

              <div className="bg-card/50 rounded-2xl p-6 mb-8 border border-red-500/20">
                <h3 className="text-lg font-semibold mb-4 text-red-400">
                  {isRTL ? 'ماذا حدث؟' : 'What happened?'}
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span>
                      {isRTL 
                        ? 'تم إلغاء عملية الدفع أو انقطعت'
                        : 'Payment was cancelled or interrupted'
                      }
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span>
                      {isRTL 
                        ? 'لم يتم خصم أي مبلغ من حسابك'
                        : 'No charges were made to your account'
                      }
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span>
                      {isRTL 
                        ? 'المنتجات لا تزال في سلة التسوق'
                        : 'Products are still in your cart'
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => window.location.href = '/checkout'}
                  className="btn-shadow-town"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {isRTL ? 'إعادة المحاولة' : 'Try Again'}
                </Button>
                
                <Button 
                  onClick={() => window.location.href = '/store'}
                  variant="outline"
                  className="btn-ghost-glow"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {isRTL ? 'العودة للمتجر' : 'Back to Store'}
                </Button>
                
                <Button 
                  onClick={() => window.location.href = '/'}
                  variant="outline"
                  className="btn-ghost-glow"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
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