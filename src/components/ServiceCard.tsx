import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  FileText,
  Plane,
  SearchX,
  UserPlus,
  Users
} from 'lucide-react';
import { Service } from '../data/services';

interface ServiceCardProps {
  service: Service;
  language: 'ar' | 'en';
}

const iconMap: Record<string, any> = {
  AlertCircle,
  SearchX,
  Users,
  UserPlus,
  FileText,
  Plane,
  CheckCircle
};

export function ServiceCard({ service, language }: ServiceCardProps) {
  const isArabic = language === 'ar';
  const Icon = iconMap[service.icon] || AlertCircle;

  const title = isArabic ? service.nameAr : service.nameEn;
  const description = isArabic ? service.descriptionAr : service.descriptionEn;
  const linkLabel = isArabic ? `افتح تفاصيل خدمة ${title}` : `Open details for ${title}`;

  return (
    <Link to={`/service/${service.id}`} aria-label={linkLabel}>
      <div className="card-gov group cursor-pointer hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        <div className="card-gov-header flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="p-3 bg-gov-500/10 rounded-lg group-hover:bg-gov-500/20 transition">
              <Icon className="text-gov-500 group-hover:scale-110 transition" size={28} />
            </div>
            <div className="flex-1">
              <h3 className={`font-bold text-gov-600 group-hover:text-gov-500 transition text-base ${isArabic ? 'font-cairo' : 'font-inter'}`}>
                {title}
              </h3>
            </div>
          </div>
          <div className={`text-gov-400 group-hover:text-gov-500 transition ${isArabic ? '-scale-x-100' : ''}`}>
            {isArabic ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </div>
        </div>

        <div className="flex-1 px-4 py-3 flex flex-col">
          <p className={`text-gray-600 text-sm leading-relaxed mb-4 flex-1 ${isArabic ? 'font-cairo' : 'font-inter'}`}>
            {description}
          </p>

          <span
            className={`btn-gov-outline text-sm w-full ${isArabic ? 'font-cairo' : 'font-inter'}`}
            aria-hidden="true"
          >
            {isArabic ? 'عرض المتطلبات' : 'View Requirements'}
          </span>
        </div>
      </div>
    </Link>
  );
}
