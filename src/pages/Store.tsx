import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ShoppingCart, Plus, Minus, Crown, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/contexts/CartContext';

interface Product {
  id: number;
  title: string;
  titleEn: string;
  price: number;
  currency: string;
  image: string;
  description: string;
  descriptionEn: string;
  category: 'homes' | 'tiers';
  categoryEn: string;
  metadata?: {
    size?: 'small' | 'medium' | 'large';
    tierLevel?: 'tier0' | 'tier1' | 'tier2' | 'tier3' | 'tier4';
  };
  features: string[];
  featuresEn: string[];
}

export default function Store() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { toast } = useToast();
  const { cart, addToCart, removeFromCart, getTotalItems, getTotalPrice } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products: Product[] = [
    // Homes Category
    {
      id: 1,
      title: 'منزل صغير',
      titleEn: 'Small Home',
      price: 45,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
      description: 'منزل صغير ومريح مثالي للبداية في المدينة',
      descriptionEn: 'Small and comfortable home perfect for starting in the city',
      category: 'homes',
      categoryEn: 'Homes',
      metadata: { size: 'small' },
      features: ['غرفة نوم واحدة', 'حمام واحد', 'مطبخ صغير', 'مساحة معيشة مريحة'],
      featuresEn: ['One bedroom', 'One bathroom', 'Small kitchen', 'Comfortable living space']
    },
    {
      id: 2,
      title: 'منزل متوسط',
      titleEn: 'Medium Home',
      price: 75,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
      description: 'منزل متوسط الحجم مع مساحات أكبر ومرافق إضافية',
      descriptionEn: 'Medium-sized home with larger spaces and additional facilities',
      category: 'homes',
      categoryEn: 'Homes',
      metadata: { size: 'medium' },
      features: ['غرفتين نوم', 'حمامين', 'مطبخ كامل', 'صالة واسعة', 'حديقة صغيرة'],
      featuresEn: ['Two bedrooms', 'Two bathrooms', 'Full kitchen', 'Spacious living room', 'Small garden']
    },
    {
      id: 3,
      title: 'منزل كبير',
      titleEn: 'Large Home',
      price: 120,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&h=300&fit=crop',
      description: 'منزل فاخر كبير مع جميع وسائل الراحة والرفاهية',
      descriptionEn: 'Luxurious large home with all comfort and luxury amenities',
      category: 'homes',
      categoryEn: 'Homes',
      metadata: { size: 'large' },
      features: ['أربع غرف نوم', 'ثلاث حمامات', 'مطبخ فاخر', 'صالة كبيرة', 'حديقة واسعة', 'مسبح خاص'],
      featuresEn: ['Four bedrooms', 'Three bathrooms', 'Luxury kitchen', 'Large living room', 'Spacious garden', 'Private pool']
    },
    // Tiers Category
    {
      id: 4,
      title: 'Tier4',
      titleEn: 'Tier4',
      price: 35,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
      description: 'باقة Tier4 - المستوى الأساسي مع مميزات جيدة',
      descriptionEn: 'Tier4 Package - Basic level with good features',
      category: 'tiers',
      categoryEn: 'Tiers',
      metadata: { tierLevel: 'tier4' },
      features: ['وصول محدود للمناطق الخاصة', 'أولوية دخول منخفضة', 'دعم أساسي'],
      featuresEn: ['Limited access to special areas', 'Low priority access', 'Basic support']
    },
    {
      id: 5,
      title: 'Tier3',
      titleEn: 'Tier3',
      price: 55,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
      description: 'باقة Tier3 - مستوى متوسط مع مميزات إضافية',
      descriptionEn: 'Tier3 Package - Medium level with additional features',
      category: 'tiers',
      categoryEn: 'Tiers',
      metadata: { tierLevel: 'tier3' },
      features: ['وصول أفضل للمناطق الخاصة', 'أولوية دخول متوسطة', 'دعم محسن', 'مميزات حصرية'],
      featuresEn: ['Better access to special areas', 'Medium priority access', 'Enhanced support', 'Exclusive features']
    },
    {
      id: 6,
      title: 'Tier2',
      titleEn: 'Tier2',
      price: 75,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
      description: 'باقة Tier2 - مستوى عالي مع امتيازات متقدمة',
      descriptionEn: 'Tier2 Package - High level with advanced privileges',
      category: 'tiers',
      categoryEn: 'Tiers',
      metadata: { tierLevel: 'tier2' },
      features: ['وصول واسع للمناطق الخاصة', 'أولوية دخول عالية', 'دعم سريع', 'مميزات VIP'],
      featuresEn: ['Wide access to special areas', 'High priority access', 'Fast support', 'VIP features']
    },
    {
      id: 7,
      title: 'Tier1',
      titleEn: 'Tier1',
      price: 100,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
      description: 'باقة Tier1 - مستوى متميز مع امتيازات شاملة',
      descriptionEn: 'Tier1 Package - Premium level with comprehensive privileges',
      category: 'tiers',
      categoryEn: 'Tiers',
      metadata: { tierLevel: 'tier1' },
      features: ['وصول شامل للمناطق الخاصة', 'أولوية دخول عالية جداً', 'دعم مخصص', 'جميع المميزات VIP'],
      featuresEn: ['Full access to special areas', 'Very high priority access', 'Dedicated support', 'All VIP features']
    },
// cars
        {
      id: 3,
      title: 'سيارة خاصة',
      titleEn: 'Car  ',
      price: 45,
      currency: 'EUR',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&h=300&fit=crop',
      description: 'منزل فاخر كبير مع جميع وسائل الراحة والرفاهية',
      descriptionEn: 'Luxurious large home with all comfort and luxury amenities',
      category: 'cars',
      categoryEn: 'cars',
      metadata: { size: 'large' },
      features: ['أربع غرف نوم'],
      featuresEn: ['Four bedrooms']
    }
  ];

  const categories = [
    { id: 'all', name: 'الكل', nameEn: 'All', icon: ShoppingCart },
    { id: 'homes', name: 'المنازل', nameEn: 'Homes', icon: Home },
    { id: 'tiers', name: 'الباقات', nameEn: 'Tiers', icon: Crown },
    { id: 'cars', name: 'السيارات', nameEn: 'Cars', icon: Crown }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast({
      title: isRTL ? 'تمت الإضافة للسلة' : 'Added to Cart',
      description: isRTL ? 'تم إضافة المنتج لسلة التسوق بنجاح' : 'Product added to cart successfully',
    });
  };

  const getProductQuantity = (productId: number) => {
    const cartItem = cart.find(item => item.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {isRTL ? 'متجر Shadow Town' : 'Shadow Town Store'}
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {isRTL 
                ? 'اكتشف مجموعة حصرية من المنتجات والباقات المميزة'
                : 'Discover an exclusive collection of products and premium packages'
              }
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-[var(--shadow-glow)]'
                    : 'bg-card hover:bg-secondary text-foreground hover:text-primary'
                }`}
              >
                <category.icon className="w-5 h-5" />
                <span>{isRTL ? category.name : category.nameEn}</span>
              </button>
            ))}
          </div>

          {/* Cart Summary */}
          {getTotalItems() > 0 && (
            <div className="fixed bottom-6 right-6 z-40 card-glow p-4 max-w-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">{isRTL ? 'السلة' : 'Cart'}</span>
                <span className="text-primary font-bold">{getTotalItems()}</span>
              </div>
              <div className="text-2xl font-bold text-primary mb-3">
                €{getTotalPrice()}
              </div>
              <Button 
                className="w-full btn-shadow-town"
                onClick={() => window.location.href = '/checkout'}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {isRTL ? 'إتمام الشراء' : 'Checkout'}
              </Button>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group card-glow hover:scale-105 transition-all duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Product Image */}
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={product.image}
                    alt={isRTL ? product.title : product.titleEn}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                    €{product.price}
                  </div>
                  {product.category === 'tiers' && product.metadata?.tierLevel && (
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-bold ${
                      product.metadata.tierLevel === 'tier0' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black' :
                      product.metadata.tierLevel === 'tier1' ? 'bg-gradient-to-r from-purple-400 to-purple-600 text-white' :
                      product.metadata.tierLevel === 'tier2' ? 'bg-gradient-to-r from-blue-400 to-blue-600 text-white' :
                      product.metadata.tierLevel === 'tier3' ? 'bg-gradient-to-r from-green-400 to-green-600 text-white' :
                      'bg-gradient-to-r from-gray-400 to-gray-600 text-white'
                    }`}>
                      {product.metadata.tierLevel.toUpperCase()}
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {isRTL ? product.title : product.titleEn}
                    </h3>
                    <p className="text-muted-foreground">
                      {isRTL ? product.description : product.descriptionEn}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {(isRTL ? product.features : product.featuresEn).slice(0, 3).map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-3 rtl:space-x-reverse pt-4">
                    {getProductQuantity(product.id) > 0 ? (
                      <div className="flex items-center space-x-3 rtl:space-x-reverse flex-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeFromCart(product.id)}
                          className="w-10 h-10 p-0"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-lg font-bold text-primary px-4">
                          {getProductQuantity(product.id)}
                        </span>
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                          className="w-10 h-10 p-0 btn-shadow-town"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 btn-shadow-town"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {isRTL ? 'إضافة للسلة' : 'Add to Cart'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}