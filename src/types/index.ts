export interface Language {
  code: 'ar' | 'en';
  name: string;
}

export interface NavItem {
  path: string;
  labelAr: string;
  labelEn: string;
}

export interface ConfirmationState {
  isOpen: boolean;
  serviceId: string | null;
  serviceName: string;
}
