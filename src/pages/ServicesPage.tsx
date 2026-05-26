import { services } from '../data/services';
import { ServiceCard } from '../components/ServiceCard';

interface ServicesPageProps {
  language: 'ar' | 'en';
}

export function ServicesPage({ language }: ServicesPageProps) {
  const isArabic = language === 'ar';

  return (
    <main className={`pt-32 pb-20 px-4 sm:px-6 lg:px-8 ${isArabic ? 'rtl' : 'ltr'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className={`mb-16 text-center ${isArabic ? 'font-cairo' : 'font-inter'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-gov-500 mb-4">
            {isArabic ? 'الخدمات المتاحة' : 'Available Services'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isArabic
              ? 'اختر الخدمة التي تحتاجها والاطّلع على جميع المتطلبات والمستندات المطلوبة'
              : 'Select the service you need and review all requirements and necessary documents'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slideInUp">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} language={language} />
          ))}
        </div>

        {/* Info Box */}
        <div className={`mt-16 glass-panel-solid p-8 rounded-xl ${isArabic ? 'rtl' : 'ltr'}`}>
          <h3 className={`text-xl font-bold text-gov-600 mb-4 flex items-center gap-2 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            <span className="text-2xl">ℹ️</span>
            {isArabic ? 'معلومات مهمة' : 'Important Information'}
          </h3>
          <p className={`text-gray-700 leading-relaxed ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            {isArabic
              ? 'جميع الخدمات المدرجة أعلاه تتطلب تقديم طلب شخصي في مركز خدمات التموين النموذجي بورفؤاد . يرجى جلب جميع المستندات المطلوبة وتقديم نموذج الطلب المكتمل..'
              : 'All services listed above require in-person submission at the Model Supply Services Center – Port Fouad. Please bring all required documents and submit the completed application form. Working Hours: Sunday to Thursday, 8:00 AM to 4:00 PM.'}
          </p>
        </div>
      </div>
    </main>
  );
}
