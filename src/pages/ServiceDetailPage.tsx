import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, ChevronLeft, FileText } from 'lucide-react';
import { getServiceById } from '../data/services';
import { ConfirmationModal } from '../components/ConfirmationModal';

interface ServiceDetailPageProps {
  language: 'ar' | 'en';
}

export function ServiceDetailPage({ language }: ServiceDetailPageProps) {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? getServiceById(serviceId) : null;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isArabic = language === 'ar';

  if (!service) {
    return (
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
          <h1 className={`text-2xl font-bold text-gov-600 mb-4 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            {isArabic ? 'لم يتم العثور على الخدمة' : 'Service Not Found'}
          </h1>
          <Link to="/services" className="btn-gov-primary inline-flex">
            {isArabic ? 'العودة للخدمات' : 'Back to Services'}
          </Link>
        </div>
      </main>
    );
  }

  const title = isArabic ? service.nameAr : service.nameEn;
  const description = isArabic ? service.descriptionAr : service.descriptionEn;
  const documents = service.documents.map((doc) => (isArabic ? doc.ar : doc.en));

  return (
    <>
      <main className={`pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-gradient-to-b from-white to-gov-50 ${isArabic ? 'rtl' : 'ltr'}`}>
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            to="/services"
            className={`flex items-center gap-2 text-gov-500 hover:text-gov-600 mb-8 font-semibold transition group ${isArabic ? 'flex-row-reverse' : ''}`}
          >
            <ChevronLeft
              size={20}
              className={`group-hover:${isArabic ? 'translate-x-1' : '-translate-x-1'} transition`}
            />
            {isArabic ? 'العودة للخدمات' : 'Back to Services'}
          </Link>

          {/* Service Header */}
          <div className={`card-gov-header p-8 mb-8 rounded-xl ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            <div className="flex items-start gap-4 mb-4">
              <div className="p-4 bg-gov-500/10 rounded-lg flex-shrink-0">
                <FileText className="text-gov-500" size={40} />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-gov-500 mb-2">{title}</h1>
                <p className="text-gray-600 text-lg">{description}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Required Documents Section */}
              {documents.length > 0 && (
                <div className="card-gov p-8 rounded-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gov-500/10 rounded-lg">
                      <FileText className="text-gov-500" size={28} />
                    </div>
                    <h2 className={`text-2xl font-bold text-gov-600 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                      {isArabic ? 'المستندات المطلوبة' : 'Required Documents'}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 p-4 bg-gov-50/50 hover:bg-gov-100/50 rounded-lg transition group"
                      >
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-gov-500 text-white flex items-center justify-center font-bold text-sm group-hover:bg-gov-600 transition mt-0.5`}>
                          {index + 1}
                        </div>
                        <p className={`text-gray-700 flex-1 leading-relaxed ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                          {doc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Card Activation Special Message */}
              {service.id === 'card-activation' && (
                <div className="card-gov p-8 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 border-2 border-blue-200">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-500/10 rounded-lg flex-shrink-0">
                      <CheckCircle className="text-blue-600" size={28} />
                    </div>
                    <div className={`flex-1 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                      <h3 className="text-lg font-bold text-blue-900 mb-2">
                        {isArabic ? 'تنبيه' : 'Notice'}
                      </h3>
                      <p className="text-blue-800 leading-relaxed">
                        {isArabic
                          ? 'يرجى زيارة مركز خدمات التموين النموذجي ببورسعيد لتفعيل بطاقتك الجديدة. لا يمكن إتمام هذه الخدمة إلكترونياً.'
                          : 'Please visit the Model Supply Services Center – Port Fouad to activate your new card. This service cannot be completed online.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>

            <aside className="lg:col-span-1">

              {/* Action Button */}
              <button
                onClick={() => setIsModalOpen(true)}
                className={`btn-gov-primary w-full justify-center mb-4 text-base py-4 ${isArabic ? 'font-cairo' : 'font-inter'}`}
              >
                {isArabic ? '✓ تأكيد الفهم' : '✓ Confirm Understanding'}
              </button>

              <Link
                to="/services"
                className={`btn-gov-secondary w-full text-center block py-3 ${isArabic ? 'font-cairo' : 'font-inter'}`}
              >
                {isArabic ? 'عودة للخدمات' : 'Back to Services'}
              </Link>

              {/* Tips Card */}
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className={`font-bold text-blue-900 mb-3 flex items-center gap-2 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                  <span>💡</span>
                  {isArabic ? 'نصائح' : 'Tips'}
                </h4>
                <ul className={`text-sm text-blue-800 space-y-2 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                  <li>• {isArabic ? 'احضر الأصل والنسخة' : 'Bring originals and copies'}</li>
                  <li>• {isArabic ? 'تحقق من البطاقة الشخصية' : 'Check personal ID'}</li>
                  <li>• {isArabic ? 'أحضر جميع المستندات' : 'Bring all documents'}</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isModalOpen}
        serviceName={title}
        language={language}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
