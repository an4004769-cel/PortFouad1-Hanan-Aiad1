import { X, AlertCircle } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  serviceName: string;
  language: 'ar' | 'en';
  onClose: () => void;
}

export function ConfirmationModal({ isOpen, serviceName, language, onClose }: ConfirmationModalProps) {
  const isArabic = language === 'ar';

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop flex items-center justify-center p-4 z-50">
      <div className={`bg-white rounded-xl shadow-2xl max-w-md w-full animate-slideInUp ${isArabic ? 'rtl' : 'ltr'}`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 flex items-start justify-between border-b border-orange-200">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-accent-orange/20 rounded-lg flex-shrink-0">
              <AlertCircle className="text-accent-orange" size={24} />
            </div>
            <div>
              <h2 className={`text-lg font-bold text-gov-500 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                {isArabic ? 'تنبيه مهم' : 'Important Notice'}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gov-600 hover:text-gov-500 transition flex-shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className={`p-6 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
          <p className="text-gray-700 mb-6 leading-relaxed">
            {isArabic
              ? `هذه الخدمة (${serviceName}) تتطلب تقديم الطلب بشكل مباشر في مركز خدمات التموين النموذجي ببورفؤاد.`
              : `This service (${serviceName}) requires in-person submission at the Model Supply Services Center – Port Fouad.`}
          </p>

          <div className={`bg-gov-50 border border-gov-200 rounded-lg p-4 mb-6 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            <p className="text-sm text-gov-700 font-medium mb-2">
              {isArabic ? 'المتطلبات:' : 'Requirements:'}
            </p>
            <ul className={`text-sm text-gov-600 space-y-1 ${isArabic ? 'mr-4' : 'ml-4'}`}>
              <li>{isArabic ? '✓ إحضار جميع المستندات المطلوبة' : '✓ Bring all required documents'}</li>
              <li>{isArabic ? '✓ جواز سفر أصلي أو بطاقة هوية' : '✓ Original passport or ID card'}</li>
              <li>{isArabic ? '✓ الحضور خلال ساعات العمل الرسمية' : '✓ Visit during official working hours'}</li>
            </ul>
          </div>

          <p className="text-xs text-gray-600 mb-6 leading-relaxed">
            {isArabic
              ? 'للمزيد من المعلومات يرجى التواصل مع المركز أو زيارتنا شخصياً. شاكرين لك!'
              : 'For more information, please contact us or visit us in person. Thank you!'}
          </p>

          {/* Buttons */}
          <div className="flex gap-3 flex-col-reverse sm:flex-row">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gov-100 text-gov-600 hover:bg-gov-200 rounded-lg font-semibold transition text-center"
            >
              {isArabic ? 'إغلاق' : 'Close'}
            </button>
            <a
              href="/services"
              className="flex-1 px-4 py-3 bg-gov-500 text-white hover:bg-gov-600 rounded-lg font-semibold transition text-center"
            >
              {isArabic ? 'العودة للخدمات' : 'Back to Services'}
            </a>
          </div>
        </div>

        {/* Footer Info */}
        <div className={`bg-gov-50 px-6 py-3 border-t border-gov-100 text-center text-xs text-gov-600 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
          {isArabic
            ? ''
            : ''}
        </div>
      </div>
    </div>
  );
}
