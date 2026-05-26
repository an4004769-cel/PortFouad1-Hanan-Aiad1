import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Lock, Users, BarChart3 } from 'lucide-react';

interface HomePageProps {
  language: 'ar' | 'en';
}

export function HomePage({ language }: HomePageProps) {
  const isArabic = language === 'ar';

  const features = [
    {
      icon: Zap,
      titleAr: 'تحول رقمي سريع',
      titleEn: 'Rapid Digital Transformation',
      descAr: 'تقديم سريع وآمن للخدمات الحكومية',
      descEn: 'Fast and secure government services delivery',
    },
    {
      icon: Lock,
      titleAr: 'أمان عالي',
      titleEn: 'High Security',
      descAr: 'حماية كاملة لبيانات المواطنين',
      descEn: 'Complete protection of citizen data',
    },
    {
      icon: Users,
      titleAr: 'خدمة عملاء متقدمة',
      titleEn: 'Advanced Support',
      descAr: 'فريق دعم متخصص 24/7',
      descEn: 'Specialized support team 24/7',
    },
    {
      icon: BarChart3,
      titleAr: 'شفافية كاملة',
      titleEn: 'Full Transparency',
      descAr: 'متابعة طلباتك بشفافية تامة',
      descEn: 'Track your requests with full transparency',
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className={`pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gov-50 via-white to-white ${isArabic ? 'rtl' : 'ltr'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="space-y-8 text-center animate-slideInUp">
            {/* Main Title */}
            <div className={`space-y-4 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gov-500">
                {isArabic ? 'مركز نموذج التموين' : 'Model Supply Services'}
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-700">
                {isArabic ? 'بورفؤاد - Port Fouad' : 'Port Fouad - بورفؤاد'}
              </h2>
            </div>

            {/* Subtitle */}
            <p className={`text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed ${isArabic ? 'font-cairo' : 'font-inter'}`}>
              {isArabic
                ? 'بوابة التحول الرقمي لخدمات التموين - منصة آمنة وسهلة لتقديم طلبات الخدمات الحكومية'
                : 'Digital Transformation Portal for Supply Services - A secure and easy platform for submitting government service requests'}
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                to="/services"
                className="btn-gov-primary inline-flex mx-auto text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {isArabic ? 'الوصول لبوابة الخدمات' : 'Access Services Portal'}
                <ArrowRight size={24} className={`${isArabic ? 'rotate-180' : ''}`} />
              </Link>
            </div>

            {/* Trust Badge */}
            <div className={`inline-flex items-center gap-2 px-6 py-3 bg-green-50 border border-green-200 rounded-full text-sm font-medium text-green-700 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              {isArabic ? '✓ نظام موثوق وآمن' : '✓ Trusted & Secure System'}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 bg-white ${isArabic ? 'rtl' : 'ltr'}`}>
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gov-500 mb-4">
              {isArabic ? 'مميزات النظام' : 'System Features'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isArabic
                ? 'نقدم خدمات حكومية متطورة بأعلى معايير الجودة والأمان'
                : 'We provide advanced government services with the highest quality and security standards'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-panel-solid p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-gov-100 rounded-lg">
                      <Icon className="text-gov-500" size={32} />
                    </div>
                  </div>
                  <h3 className={`font-bold text-gov-600 mb-2 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                    {isArabic ? feature.titleAr : feature.titleEn}
                  </h3>
                  <p className={`text-sm text-gray-600 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                    {isArabic ? feature.descAr : feature.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Overview Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 bg-gov-50 ${isArabic ? 'rtl' : 'ltr'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-3xl md:text-4xl font-bold text-gov-500 mb-12 text-center ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            {isArabic ? 'ما نقدمه' : 'What We Offer'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                numberAr: '8+',
                numberEn: '8+',
                titleAr: 'خدمات متنوعة',
                titleEn: 'Diverse Services',
                descAr: 'تغطي جميع احتياجات المواطنين الأساسية',
                descEn: 'Covering all citizens\' basic needs',
              },
              {
                numberAr: '24/7',
                numberEn: '24/7',
                titleAr: 'متاح دائماً',
                titleEn: 'Always Available',
                descAr: 'الوصول للخدمات في أي وقت',
                descEn: 'Access services anytime',
              },
              {
                numberAr: '100%',
                numberEn: '100%',
                titleAr: 'آمن وموثوق',
                titleEn: 'Safe & Reliable',
                descAr: 'أعلى معايير الحماية والأمان',
                descEn: 'Highest security standards',
              },
            ].map((item, index) => (
              <div key={index} className="card-gov-header text-center p-8 bg-white hover:shadow-lg transition">
                <div className={`text-4xl font-bold text-gov-500 mb-2 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                  {isArabic ? item.numberAr : item.numberEn}
                </div>
                <h3 className={`text-lg font-bold text-gov-600 mb-2 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                  {isArabic ? item.titleAr : item.titleEn}
                </h3>
                <p className={`text-sm text-gray-600 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                  {isArabic ? item.descAr : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${isArabic ? 'rtl' : 'ltr'}`}>
        <div className="max-w-4xl mx-auto text-center space-y-8 glass-panel-solid p-12 rounded-2xl">
          <h2 className={`text-3xl md:text-4xl font-bold text-gov-500 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            {isArabic ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
          </h2>
          <p className={`text-lg text-gray-600 max-w-2xl mx-auto ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            {isArabic
              ? 'اختر الخدمة التي تحتاجها والاطّلع على جميع المتطلبات والتعليمات'
              : 'Choose the service you need and review all requirements and instructions'}
          </p>
          <Link
            to="/services"
            className="btn-gov-primary inline-flex mx-auto text-lg px-8 py-4"
          >
            {isArabic ? 'استكشف الخدمات الآن' : 'Explore Services Now'}
            <ArrowRight size={24} className={`${isArabic ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </section>
    </main>
  );
}
