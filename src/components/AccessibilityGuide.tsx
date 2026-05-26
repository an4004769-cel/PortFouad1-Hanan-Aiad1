import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ear, ListOrdered, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { getServiceById, services } from '../data/services';

interface AccessibilityGuideProps {
  language: 'ar' | 'en';
}

interface GuideContent {
  title: string;
  intro: string;
  steps: string[];
  actionHref?: string;
  actionLabel?: string;
  note?: string;
}

const AUTO_SPEAK_STORAGE_KEY = 'voice-guide-auto-play';

function buildGuideContent(pathname: string, language: 'ar' | 'en'): GuideContent {
  const isArabic = language === 'ar';

  if (pathname === '/') {
    return isArabic
      ? {
          title: 'مرشد الصفحة الرئيسية',
          intro: 'أنت الآن في الصفحة الرئيسية لمركز نموذج التموين. هذا المرشد سيشرح لك ما تفعله خطوة بخطوة.',
          steps: [
            'استمع أولاً إلى وصف الموقع للتأكد أنك في البوابة الصحيحة لخدمات التموين.',
            'اضغط على زر الوصول لبوابة الخدمات للانتقال إلى قائمة الخدمات المتاحة.',
            'بعد فتح صفحة الخدمات، اختر الخدمة المناسبة لك ثم افتح تفاصيلها.',
            'داخل كل خدمة ستجد المستندات المطلوبة وتعليمات التقديم قبل الذهاب إلى المركز.'
          ],
          actionHref: '/services',
          actionLabel: 'اذهب إلى الخدمات',
          note: 'إذا كنت تستخدم قارئ شاشة، يمكنك تشغيل هذا المرشد في أي صفحة لإعادة شرح الخطوات.'
        }
      : {
          title: 'Home Page Guide',
          intro: 'You are on the home page of the supply services portal. This guide explains what to do step by step.',
          steps: [
            'Listen to the page description first to confirm you are in the correct portal.',
            'Open the services portal button to move to the list of available services.',
            'On the services page, choose the service you need and open its details.',
            'Inside each service page, review the required documents and instructions before visiting the center.'
          ],
          actionHref: '/services',
          actionLabel: 'Go to Services',
          note: 'You can replay this guide from any page whenever you need help.'
        };
  }

  if (pathname === '/services') {
    const serviceSummaries = services.map((service) => {
      const name = isArabic ? service.nameAr : service.nameEn;
      const docs = service.documents.map((doc) => (isArabic ? doc.ar : doc.en));

      if (docs.length === 0) {
        return isArabic
          ? `الخدمة ${name}. لا توجد مستندات معروضة، لكن يجب التوجه إلى المركز لإتمام الخدمة.`
          : `Service ${name}. No documents are listed, but you still need to visit the center to complete it.`;
      }

      return isArabic
        ? `الخدمة ${name}. المستندات المطلوبة هي: ${docs
            .map((doc, index) => `المستند ${index + 1}: ${doc}`)
            .join(' . ')}`
        : `Service ${name}. Required documents are: ${docs
            .map((doc, index) => `Document ${index + 1}: ${doc}`)
            .join(' . ')}`;
    });

    return isArabic
      ? {
          title: 'مرشد صفحة الخدمات',
          intro: 'أنت الآن في صفحة الخدمات المتاحة. هذا المرشد سيذكر كل خدمة ثم يقرأ المستندات المطلوبة لها بالتحديد.',
          steps: [
            'تحرك بين بطاقات الخدمات حتى تصل إلى اسم الخدمة التي تريدها.',
            'افتح بطاقة الخدمة لعرض التفاصيل الكاملة والمستندات المطلوبة.',
            'بعد فتح التفاصيل، راجع قائمة المستندات عنصرًا عنصرًا.',
            'اضغط على زر تأكيد الفهم بعد الانتهاء، ثم توجّه إلى المركز ومعك جميع المستندات.',
            ...serviceSummaries
          ],
          note: 'جميع الخدمات المعروضة تتطلب التقديم حضوريًا في مركز خدمات التموين النموذجي ببورفؤاد.'
        }
      : {
          title: 'Services Page Guide',
          intro: 'You are on the services page. This guide will name each service and read its exact required documents.',
          steps: [
            'Move through the service cards until you find the service you want.',
            'Open the card to view the full details and required documents.',
            'Read the document list carefully, one item at a time.',
            'Use the confirm understanding button when finished, then visit the center with all documents.',
            ...serviceSummaries
          ],
          note: 'All listed services require in-person submission at the Model Supply Services Center in Port Fouad.'
        };
  }

  if (pathname.startsWith('/service/')) {
    const serviceId = pathname.split('/').pop() ?? '';
    const service = getServiceById(serviceId);

    if (service) {
      const title = isArabic ? service.nameAr : service.nameEn;
      const documents = service.documents.map((doc) => (isArabic ? doc.ar : doc.en));
      const steps = isArabic
        ? [
            `أنت الآن داخل خدمة ${title}. استمع إلى وصف الخدمة أولاً لفهم المطلوب.`,
            documents.length > 0
              ? `راجع المستندات المطلوبة وعددها ${documents.length}. ${documents
                  .map((doc, index) => `المستند ${index + 1}: ${doc}`)
                  .join(' . ')}`
              : 'لا توجد مستندات معروضة في هذه الصفحة، لكن الخدمة تتطلب التوجه إلى المركز.',
            'بعد التأكد من تجهيز المستندات، اضغط على زر تأكيد الفهم.',
            'يمكنك بعد ذلك الرجوع إلى صفحة الخدمات أو التوجّه إلى المركز لإتمام الطلب حضوريًا.'
          ]
        : [
            `You are now viewing ${title}. Listen to the service description first.`,
            documents.length > 0
              ? `Review the required documents. There are ${documents.length} items. ${documents
                  .map((doc, index) => `Document ${index + 1}: ${doc}`)
                  .join(' . ')}`
              : 'No documents are listed on this page, but the service still requires visiting the center.',
            'Once you are sure everything is prepared, use the confirm understanding button.',
            'Then return to the services page or visit the center to complete the request in person.'
          ];

      return {
        title: isArabic ? 'مرشد تفاصيل الخدمة' : 'Service Details Guide',
        intro: isArabic
          ? `هذا مرشد خدمة ${title}.`
          : `This is the guide for ${title}.`,
        steps,
        actionHref: '/services',
        actionLabel: isArabic ? 'العودة للخدمات' : 'Back to Services',
        note: isArabic
          ? 'إذا لم تسمع الكلام بوضوح، استخدم زر إعادة القراءة.'
          : 'If you need to hear the instructions again, use replay.'
      };
    }
  }

  return isArabic
    ? {
        title: 'مرشد التنقل',
        intro: 'هذه الصفحة لا تحتوي على مرشد خاص، لكن يمكنك العودة إلى الخدمات للمتابعة.',
        steps: [
          'افتح قائمة التنقل من أعلى الصفحة.',
          'اختر الخدمات للوصول إلى قائمة الخدمات المتاحة.',
          'افتح الخدمة التي تريدها واستمع إلى الخطوات الخاصة بها.'
        ],
        actionHref: '/services',
        actionLabel: 'افتح الخدمات'
      }
    : {
        title: 'Navigation Guide',
        intro: 'This page has no dedicated guide, but you can return to the services page to continue.',
        steps: [
          'Open the navigation area at the top of the page.',
          'Choose services to reach the available services list.',
          'Open the service you need and listen to its steps.'
        ],
        actionHref: '/services',
        actionLabel: 'Open Services'
      };
}

export function AccessibilityGuide({ language }: AccessibilityGuideProps) {
  const location = useLocation();
  const isArabic = language === 'ar';
  const guide = useMemo(() => buildGuideContent(location.pathname, language), [language, location.pathname]);
  const welcomeMessage = isArabic
    ? 'اهلا بكم في المركز النموذجي للخدمات التموينيه ببورفؤاد'
    : 'Welcome to the Model Supply Services Center in Port Fouad.';
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isPanelVisible, setIsPanelVisible] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(() => {
    const stored = localStorage.getItem(AUTO_SPEAK_STORAGE_KEY);
    return stored ? stored === 'true' : true;
  });

  const fullText = useMemo(() => {
    return [welcomeMessage, guide.title, guide.intro, ...guide.steps.map((step, index) => `${isArabic ? 'الخطوة' : 'Step'} ${index + 1}. ${step}`), guide.note]
      .filter(Boolean)
      .join(' . ');
  }, [guide, isArabic, welcomeMessage]);

  const stopSpeaking = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setIsSpeaking(false);
    setStatusMessage(isArabic ? 'تم إيقاف الإرشاد الصوتي.' : 'Voice guidance stopped.');
  };

  const speakGuide = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatusMessage(
        isArabic ? 'المتصفح الحالي لا يدعم الإرشاد الصوتي.' : 'This browser does not support voice guidance.'
      );
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(fullText);
    const availableVoices = window.speechSynthesis.getVoices();
    const matchingVoice = availableVoices.find((voice) =>
      isArabic ? voice.lang.toLowerCase().startsWith('ar') : voice.lang.toLowerCase().startsWith('en')
    );

    if (matchingVoice) {
      utterance.voice = matchingVoice;
      utterance.lang = matchingVoice.lang;
    } else {
      utterance.lang = isArabic ? 'ar-EG' : 'en-US';
    }

    utterance.rate = 0.92;
    utterance.pitch = 1;
    utterance.onstart = () => {
      setIsSpeaking(true);
      setStatusMessage(isArabic ? 'يتم الآن تشغيل الإرشاد الصوتي.' : 'Voice guidance is now playing.');
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setStatusMessage(isArabic ? 'انتهى الإرشاد الصوتي.' : 'Voice guidance finished.');
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setStatusMessage(isArabic ? 'تعذر تشغيل الإرشاد الصوتي.' : 'Voice guidance could not be played.');
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    localStorage.setItem(AUTO_SPEAK_STORAGE_KEY, String(autoSpeak));
  }, [autoSpeak]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return undefined;
    }

    const synth = window.speechSynthesis;
    const handleVoicesChanged = () => {
      if (autoSpeak) {
        synth.cancel();
        speakGuide();
      }
    };

    synth.addEventListener('voiceschanged', handleVoicesChanged);
    return () => {
      synth.removeEventListener('voiceschanged', handleVoicesChanged);
    };
  }, [autoSpeak, fullText, isArabic]);

  useEffect(() => {
    if (!autoSpeak) {
      setStatusMessage(
        isArabic
          ? 'التشغيل التلقائي متوقف. استخدم زر تشغيل الإرشاد الصوتي عند الحاجة.'
          : 'Auto play is off. Use play voice guidance whenever you need it.'
      );
      return;
    }

    const timer = window.setTimeout(() => {
      speakGuide();
    }, 500);

    return () => {
      window.clearTimeout(timer);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [fullText, autoSpeak]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {!isPanelVisible && (
        <button
          onClick={() => setIsPanelVisible(true)}
          className={`fixed bottom-4 z-50 ${isArabic ? 'left-4' : 'right-4'} btn-gov-primary px-4 py-3 rounded-full shadow-xl`}
          aria-label={isArabic ? 'إظهار المرشد الصوتي' : 'Show voice guide'}
        >
          <Ear size={18} />
          <span>{isArabic ? 'إظهار المرشد' : 'Show Guide'}</span>
        </button>
      )}

      {isPanelVisible && (
        <aside
          className={`fixed bottom-4 z-50 w-[min(26rem,calc(100vw-2rem))] ${
            isArabic ? 'left-4' : 'right-4'
          } bg-white border border-gov-100 shadow-xl rounded-2xl overflow-hidden`}
          aria-label={isArabic ? 'مرشد صوتي للمكفوفين' : 'Voice guide for blind users'}
        >
          <div className="bg-gov-500 text-white px-4 py-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-white/15">
                  <Ear size={20} />
                </div>
                <div className={isArabic ? 'font-cairo' : 'font-inter'}>
                  <h2 className="font-bold text-base">
                    {isArabic ? 'مرشد صوتي للمكفوفين' : 'Voice Accessibility Guide'}
                  </h2>
                  <p className="text-xs text-white/85">{guide.title}</p>
                </div>
              </div>

              <button
                onClick={() => setIsPanelVisible(false)}
                className="p-2 rounded-full bg-white/15 hover:bg-white/25 transition"
                aria-label={isArabic ? 'إخفاء المرشد مع استمرار الصوت' : 'Hide guide and keep audio playing'}
                title={isArabic ? 'إخفاء المرشد مع استمرار الصوت' : 'Hide guide and keep audio playing'}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className={`p-4 space-y-4 max-h-[70vh] overflow-y-auto ${isArabic ? 'font-cairo text-right' : 'font-inter text-left'}`}>
            <p className="text-sm font-semibold text-gov-600 leading-6">{welcomeMessage}</p>
            <p className="text-sm text-gray-700 leading-6">{guide.intro}</p>

            <div className="rounded-xl bg-gov-50 border border-gov-100 p-3">
              <div className="flex items-center gap-2 text-gov-600 font-semibold mb-2">
                <ListOrdered size={18} />
                <span>{isArabic ? 'الخطوات' : 'Steps'}</span>
              </div>
              <ol className="space-y-2 text-sm text-gray-700 leading-6">
                {guide.steps.map((step, index) => (
                  <li key={`${location.pathname}-${index}`} className="flex items-start gap-2">
                    <span className="min-w-6 h-6 rounded-full bg-gov-500 text-white text-xs flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {guide.note && <p className="text-xs text-gray-500 leading-5">{guide.note}</p>}

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={speakGuide}
                className="btn-gov-primary text-sm"
                aria-label={isArabic ? 'تشغيل الإرشاد الصوتي' : 'Play voice guidance'}
              >
                <Volume2 size={18} />
                {isArabic ? 'تشغيل' : 'Play'}
              </button>

              <button
                onClick={stopSpeaking}
                className="btn-gov-secondary text-sm"
                aria-label={isArabic ? 'إيقاف الإرشاد الصوتي' : 'Stop voice guidance'}
              >
                <VolumeX size={18} />
                {isArabic ? 'إيقاف' : 'Stop'}
              </button>

              <button
                onClick={speakGuide}
                className="btn-gov-outline text-sm"
                aria-label={isArabic ? 'إعادة قراءة التعليمات' : 'Replay instructions'}
              >
                <RotateCcw size={18} />
                {isArabic ? 'إعادة' : 'Replay'}
              </button>

              <button
                onClick={() => setAutoSpeak((current) => !current)}
                className={`text-sm rounded-lg border-2 px-4 py-3 font-semibold transition ${
                  autoSpeak
                    ? 'border-gov-500 text-gov-500 hover:bg-gov-50'
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
                aria-pressed={autoSpeak}
                aria-label={isArabic ? 'تبديل التشغيل التلقائي' : 'Toggle automatic playback'}
              >
                {autoSpeak
                  ? isArabic
                    ? 'تشغيل تلقائي: نعم'
                    : 'Auto Play: On'
                  : isArabic
                    ? 'تشغيل تلقائي: لا'
                    : 'Auto Play: Off'}
              </button>
            </div>

            {guide.actionHref && guide.actionLabel && (
              <Link to={guide.actionHref} className="btn-gov-secondary w-full text-sm">
                {guide.actionLabel}
              </Link>
            )}

            <p className="text-xs text-gray-500">
              {isSpeaking
                ? isArabic
                  ? 'يتم الآن تشغيل الإرشاد الصوتي.'
                  : 'Voice guidance is playing now.'
                : statusMessage}
            </p>
          </div>
        </aside>
      )}
    </>
  );
}
