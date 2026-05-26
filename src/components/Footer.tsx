interface FooterProps {
  language: 'ar' | 'en';
}

export function Footer({ language }: FooterProps) {
  const isArabic = language === 'ar';
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`bg-gov-500 text-white mt-20 ${isArabic ? 'rtl font-cairo' : 'ltr font-inter'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              {isArabic ? 'عن المركز' : 'About Center'}
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              {isArabic
                ? 'بوابة التحول الرقمي لخدمات التموين بمركز نموذج بورفؤاد تقدم خدمات رقمية متطورة لتسهيل وصول المواطنين إلى الخدمات الحكومية.'
                : 'Digital transformation portal for supply services at Model Supply Services Center - Port Fouad provides advanced digital services to facilitate citizen access to government services.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              {isArabic ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="/" className="hover:text-white transition">
                  {isArabic ? 'الرئيسية' : 'Home'}
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-white transition">
                  {isArabic ? 'الخدمات' : 'Services'}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {isArabic ? 'الشروط والأحكام' : 'Terms & Conditions'}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              {isArabic ? 'تواصل معنا' : 'Contact Us'}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <span className="font-medium">{isArabic ? 'الهاتف' : 'Phone'}:</span>
                <br />
                01210723917
              </li>
              <li>
                <span className="font-medium">{isArabic ? 'البريد الإلكتروني' : 'Email'}:</span>
                <br />
                porfouadcs@gmail.com
              </li>
              <li>
                <span className="font-medium">{isArabic ? 'العنوان' : 'Address'}:</span>
                <br />
                {isArabic ? 'بورفؤاد - مصر' : 'Port Fouad, Egypt'}
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
            <p>
              {isArabic
                ? `© ${currentYear} مركز نموذج خدمات التموين - جميع الحقوق محفوظة`
                : `© ${currentYear} Model Supply Services Center - All Rights Reserved`}
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">
                {isArabic ? 'تويتر' : 'Twitter'}
              </a>
              <a href="#" className="hover:text-white transition">
                {isArabic ? 'فيسبوك' : 'Facebook'}
              </a>
              <a href="#" className="hover:text-white transition">
                {isArabic ? 'إنستجرام' : 'Instagram'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
