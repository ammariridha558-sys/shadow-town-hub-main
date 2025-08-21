import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Search, Download, ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/hooks/useLanguage';

export default function Rules() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<number | null>(0);

  // Sample rules data - this would come from a database
  const rulesCategories = [
    {
      id: 1,
      title: 'قوانين الحياة الجديدة  ',
      titleEn: 'NLR Rule',
      rules: [
        {
    id: 1,
    content:
      "في حال اغمائك بشكل كامل لا يمكنك الكلام او الحركة او فعل أي شيء. في حال تم اسقاطك من قبل شخص وتم انعاشك من قبل مسعفين تستطيع تذكر جميع الاحداث. في حال تم حرق جثتك من احد اللاعبين اللذين لديهم عداوة معك لا تستطيع تذكر أي شيء حصل لك (منها العداوات او الاحداث)."
  },
  {
    id: 2,
    content:
      "الباور جيمنج - PowerGaming: استخدام الوسائل غير موجودة في اللعبة للحصول على ميزة أو عدم التوافق مع العالم بطريقة معقولة وبشكل واقعي. هناك الكثير من المواقف والامثلة التي تندرج تحت Powergaming."
  },
  {
    id: 3,
    content:
      "الميتا جيمنج - Metagaming: أي معلومة تحصل عليها من خارج المدينة (مثل معلومة من بث، دسكورد، يوتيوب...) واستخدامها داخل اللعبة تعتبر مخالفة."
  },
  {
    id: 4,
    content:
      "الخوف على الحياة - NVL: عدم الخوف بشكل واقعي على حياتك عندما تتعرض للتهديد بالأسلحة أو بأذى شديد من وسائل أخرى يعتبر مخالفة. مثال: إذا كان هناك أداة تعرض حياتك للخطر يجب أن تتصرف بخوف واقعي."
  },
  {
    id: 5,
    content:
      "القتل العشوائي - RDM: قتل الأشخاص دون سبب، أو بصورة عشوائية، أو بدون وجود عداوة يعتبر ممنوع ومخالف للنظام العام."
  },
  {
    id: 6,
    content:
      "قانون تقدير الحياة - NWL: الحفاظ على حياتك وحياة الآخرين وعدم التهور. لا تستهين بقتل الأشخاص ولا تقاوم المجرم أو الشرطة أو أي شخص مسلح إذا كنت أعزل. يحق لك الدفاع عن نفسك عند الضرورة، لكن يجب محاورة اللاعب والتفاوض قبل أي فعل يعرض حياته للخطر."
  },
  { id: 7, content: "يجب الحفاظ على أجواء إيجابية ومريحة للجميع." },
  { id: 8, content: "بقياسه بالحياة الواقعية [RP] يجب عليك فهم معنى الـRP." },
  { id: 9, content: "يمنع التحدث بالسياسة أو الأعراض أو الدين وأيضًا المضايقات (باند نهائي)." },
  { id: 10, content: "يمنع تقليد الكركترات أو الأسماء الموجودة بالسيرفر." },
  { id: 11, content: "يجب وضع اسم كركتر واقعي." },
  { id: 12, content: "يمنع حضور كركتر آخر لك بنفس السيناريو." },
  { id: 13, content: "يمنع دخول البيوت/الشقق أثناء السيناريو." },
  {
   
   id: 14,  content: "يجب تشغيل برنامج التصوير (20 دقيقة على الأقل) مع الصوت عبر GeForce. ويُمنع استخدام Game Capture."
      
  },
  { id: 15, content: "يمنع التدخل في سيناريو قائم." },
  { id: 16, content: "يمنع لبس الملابس أو الحزام العسكري." },
  {
    id: 17,
    content:
      "يمنع التعرض للمسعفين إلا إذا اعتدوا عليك. كما يمنع سرقة أو تدمير أغراض الشرطة أو المسعفين."
  },
  { id: 18, content: "تمنع الشخصنة بجميع أشكالها." },
  {
    id: 19,  content: "يمنع الميتا قيمينغ (Meta Gaming) عبر أي برامج خارجية مثل الدسكورد أو غيره."
  },
      ]
    },
    {
      id: 2,
      title: 'القوانين العامة',
      titleEn: 'General Rule',
      rules: [
      { id: 1, content: "يُمنع استخدام الألفاظ النابية أو السب والشتم في الشات العام" },
      { id: 2, content: "يجب احترام جميع اللاعبين والموظفين في السيرفر" },
      { id: 3, content: "يُمنع التحرش أو التنمر بأي شكل من الأشكال" },
      { id: 4, content: "يجب الحفاظ على أجواء إيجابية ومريحة للجميع" },
      { id: 5, content: "بقياسه بالحياة الواقعية [RP] يجب عليك فهم معنى الـ RP" },
      { id: 6, content: "يمنع التحدث بالسياسة والأعراض والدين وأيضًا المضايقات (باند نهائي)" },
      { id: 7, content: "يمنع تقليد الكركترات أو الأسماء الموجودة بالسيرفر" },
      { id: 8, content: "يجب وضع اسم كركتر واقعي" },
      { id: 9, content: "يمنع حضور كركتر آخر لك بنفس السيناريو" },
      { id: 10, content: "يمنع دخول البيوت/الشقق أثناء السيناريو" },
      { id: 11, content: "يجب تشغيل برنامج التصوير (20 دقيقة) مع الصوت عبر GeForce ويحظر Game Capture" },
      { id: 12, content: "يمنع التدخل في سيناريو قائم" },
      { id: 13, content: "يمنع لبس الملابس أو الحزام العسكري" },
      { id: 14, content: "يمنع التعرض للمسعفين إلا في حال اعتدوا عليك، ويمنع سرقة أو تدمير أغراض الشرطة/المسعفين" },
      { id: 15, content: "تمنع الشخصنة بجميع أشكالها" },
      { id: 16, content: "يمنع الميتا قيمينغ (Meta Gaming) عبر ديسكورد أو برامج خارجية" },
      { id: 17, content: "يمنع ارتداء الخوذ أثناء الاشتباكات النارية" },
      { id: 18, content: "يمنع استخدام أي جرافيكس أو برنامج خارجي يساعد على اللعب" },
      { id: 19, content: "يمنع حرق/تفجير الجثث أو إهانة اللاعبين بعد قتلهم" },
      { id: 20, content: "يمنع تغيير ملامح الوجه أو الشعر بعد عملية إجرامية" },
      { id: 21, content: "يمنع عودة الشخص الميت للسيناريو" },
      { id: 22, content: "يمنع ترابط شخصياتك (Character Linking) أو تكرار الأسماء" },
      { id: 23, content: "يجب تقمص شخصيتك بشكل كامل (حتى مع الأصدقاء)" },
      { id: 24, content: "إذا غيرت صوت الكركتر ببرنامج خارجي يجب أن يبقى ثابتًا" },
      { id: 25, content: "يجب تقدير قيمة المركبة والقيادة بشكل سليم" },
      { id: 26, content: "الكذب بمصطلحات مثل (سحر، صداع...) يعرضك للمحاسبة" },
      { id: 27, content: "ممنوع الكلام المشفر (Double Meaning)" },
      { id: 28, content: "يمنع الغش أو استغلال الثغرات أو الأوامر (باند نهائي)" },
      { id: 29, content: "عند الموت يجب نسيان المتسببين فقط" },
      { id: 30, content: "ممنوع الستريم سنايب (باند نهائي)" },
      { id: 31, content: "بعد إعادة تشغيل السيرفر (إعصار) يجب استكمال السيناريو كما كان" },
      { id: 32, content: "يمنع التحدث عن أمور خارج الرول بلاي" },
      { id: 33, content: "يجب الالتزام بالذوق العام في الملابس" },
      { id: 34, content: "يمنع الخروج من السيرفر أثناء/بعد السيناريو إلا بعد 10 دقائق من انتهائه" },
      { id: 35, content: "يمنع القتل لأسباب تافهة أو شخصية" },
      { id: 36, content: "لا يسمح بارتداء عدة الغوص خارج البحر" },
      { id: 37, content: "يمنع حمل اللاعب أثناء ركوب الدباب/المركبة" },
      { id: 38, content: "أي إساءة متكررة تعرضك للمحاسبة" },
      { id: 39, content: "يمنع معالجة شخص بوجود مسعفين بالمستشفى" },
      { id: 40, content: "يجب تقدير الموقف تحت أي ظرف" },
      { id: 41, content: "يمنع التواجد بالسيرفر أثناء مشاهدة بث للسيرفر" },
      { id: 42, content: "يمنع الألفاظ السوقية بلا سبب" },
      { id: 43, content: "يمنع إطلاق النار في المناطق الحكومية" },
      { id: 44, content: "يجب ارتداء ملابس مناسبة للعمل/الوظيفة" },
      { id: 45, content: "يمنع السرقات الكبيرة قبل الإعصار (مجوهرات، بنك، بيوت، متحف، كازينو) خلال 45 دقيقة" },
      { id: 46, content: "يمنع سرقة (الدن الرقمي/مغسلة/صرافة نقدية) قبل الإعصار بـ 30 دقيقة" },
      { id: 47, content: "السرقات الأخرى مسموحة حتى 15 دقيقة قبل الإعصار" },
      { id: 48, content: "يمنع مشاركة حساباتك أو معلوماتك الشخصية (Steam, Rockstar...)" },
      { id: 49, content: "يمنع التخريم أو الطلق من خلف الجدار" },
      { id: 50, content: "يمنع الاحتماء بالمناطق الآمنة/استفزاز اللاعبين داخلها" },
      { id: 51, content: "يمنع سرقة أغراض الشرطة/المسعفين" },
      { id: 52, content: "يمنع القفز بالمركبة قفزات انتحارية" },
      { id: 53, content: "يجب أن يكون التهديد مباشرًا (لا من داخل السيارة)" },
      { id: 54, content: "لا يحق لك قتل مواطن انصاع لأوامرك" },
      { id: 55, content: "يمنع انتحال شخصية أي وظيفة حكومية أو مدنية (عقاري، ورشة...)" }
      ]
    },
    {
      id: 3,
      title: 'قوانين الشرطة',
      titleEn: 'Police Rules',
      rules: [
        { id: 5, content: 'يجب على الشرطي ارتداء الزي الرسمي أثناء الخدمة' },
        { id: 6, content: 'لا يُسمح باستخدام القوة المفرطة إلا في الحالات الضرورية' },
        { id: 7, content: 'يجب قراءة حقوق المتهم قبل الاعتقال' },
        { id: 8, content: 'التعامل مع المواطنين بكل احترام ومهنية' }
      ]
    },
    {
      id: 4,
      title: 'قوانين العصابات',
      titleEn: 'Gang Rules',
      rules: [
        { id: 9, content: 'يُمنع القتل العشوائي بدون سبب مقنع' },
        { id: 10, content: 'يجب وجود RP مناسب قبل بدء أي صراع' },
        { id: 11, content: 'احترام حدود المناطق والأراضي' },
        { id: 12, content: 'التعاون مع الإدارة عند الحاجة' }
      ]
    },
    {
      id: 5,
      title: 'النظام الاقتصادي',
      titleEn: 'Economic System',
      rules: [
        { id: 13, content: 'يُمنع استغلال الثغرات للحصول على أموال' },
        { id: 14, content: 'التجارة يجب أن تكون واقعية ومنطقية' },
        { id: 15, content: 'احترام أسعار السوق المحددة' },
        { id: 16, content: 'يُمنع التلاعب بنظام البنوك' }
      ]
    }
  ];

  const filteredCategories = rulesCategories.map(category => ({
    ...category,
    rules: category.rules.filter(rule => 
      rule.content.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.rules.length > 0);

  const downloadPDF = () => {
    // This would generate a PDF of all rules
    console.log('Downloading rules PDF...');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Banner */}
      <div className="relative h-64 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 flex items-center justify-center overflow-hidden">
        <img 
          src="/lovable-uploads/4b4bd928-d1e1-47cb-8f78-50a4f1899e38.png" 
          alt="Server Rules Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 to-background/60" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-glow">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {isRTL ? 'قوانين السيرفر' : 'Server Rules'}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mt-4">
            {isRTL 
              ? 'اقرأ القوانين بعناية لضمان تجربة لعب ممتعة وآمنة للجميع'
              : 'Read the rules carefully to ensure an enjoyable and safe gaming experience for everyone'
            }
          </p>
        </div>
      </div>
      
      <main className="pt-8 pb-16">
        <div className="container mx-auto px-4">

          {/* Search and Download Section */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder={t('common.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 rtl:pr-10 rtl:pl-3 rounded-2xl bg-card border-border"
              />
            </div>
            <Button
              onClick={downloadPDF}
              className="btn-shadow-town"
            >
              <Download className="w-4 h-4 mr-2" />
              {isRTL ? 'تحميل PDF' : 'Download PDF'}
            </Button>
          </div>

          {/* Rules Categories */}
          <div className="max-w-4xl mx-auto space-y-6">
            {filteredCategories.map((category, index) => (
              <div
                key={category.id}
                className="card-glow animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => setExpandedCategory(
                    expandedCategory === category.id ? null : category.id
                  )}
                  className="w-full flex items-center justify-between p-6 text-left rtl:text-right"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      {isRTL ? category.title : category.titleEn}
                    </h2>
                    <p className="text-muted-foreground">
                      {category.rules.length} {isRTL ? 'قانون' : 'rules'}
                    </p>
                  </div>
                  
                  <div className="text-primary">
                    {expandedCategory === category.id ? (
                      <ChevronDown className="w-6 h-6" />
                    ) : (
                      <ChevronRight className="w-6 h-6" />
                    )}
                  </div>
                </button>

                {expandedCategory === category.id && (
                  <div className="px-6 pb-6 space-y-4 animate-slide-up">
                    {category.rules.map((rule) => (
                      <div
                        key={rule.id}
                        className="flex items-start space-x-4 rtl:space-x-reverse p-4 bg-secondary/20 rounded-2xl hover:bg-secondary/30 transition-colors duration-200"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-sm">
                          {rule.id}
                        </div>
                        <p className="text-foreground leading-relaxed flex-1">
                          {rule.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Important Notice */}
          <div className="max-w-4xl mx-auto mt-12 card-shadow-town p-8 text-center bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
            <h3 className="text-2xl font-bold text-primary mb-4">
              {isRTL ? 'تنبيه مهم' : 'Important Notice'}
            </h3>
            <p className="text-foreground leading-relaxed">
              {isRTL 
                ? 'عدم معرفة القوانين لا يعفي من المسؤولية. يجب على جميع اللاعبين قراءة والالتزام بهذه القوانين. في حالة مخالفة أي قانون، سيتم اتخاذ الإجراءات المناسبة.'
                : 'Ignorance of the rules does not exempt from responsibility. All players must read and abide by these rules. In case of violating any rule, appropriate action will be taken.'
              }
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}