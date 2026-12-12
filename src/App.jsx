import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  MessageSquare, BookOpen, Scale, LayoutDashboard, HelpCircle, PhoneCall,
  Search, User, LogIn, LogOut, UserPlus, Sparkles, CheckCircle2, AlertTriangle,
  FileText, Bookmark, BookmarkCheck, ShieldCheck, Landmark, ArrowLeft, Send,
  Calculator, ChevronDown, ChevronUp, ExternalLink, X, Settings, Key,
  Clock, Building2, Briefcase, Award, Filter, Trash2, Info, Check, Globe,
  Users, Headphones, Mic, Paperclip, Copy, RefreshCw, PlusCircle, Lock
} from 'lucide-react';

// ============================================================================
// 1. قاعدة المعرفة الضريبية المصرية الموثقة (مصلحة الضرائب المصرية ووزارة المالية)
// ============================================================================
const INITIAL_FACILITATIONS = [
  {
    id: 'fac-152',
    category: 'sme',
    categoryLabelAr: 'المشروعات الصغيرة والمتوسطة',
    categoryLabelEn: 'SMEs & Micro Enterprises',
    status: 'confirmed',
    validUntil: 'سارٍ وفق أحكام القانون',
    titleAr: 'المعاملة الضريبية المبسطة للمشروعات المتوسطة والصغيرة ومتناهية الصغر',
    titleEn: 'Simplified Tax Regime for MSMEs (Law No. 152 of 2020)',
    summaryAr: 'نظام ضريبي مبسط بناءً على حجم الأعمال السنوي دون الحاجة لإمساك دفاتر وحسابات معقدة، مع الإعفاء من ضريبة الدمغة ورسوم التوثيق.',
    summaryEn: 'A simplified tax regime determining annual tax on a lump-sum or simplified proportional basis according to annual turnover.',
    conditionsAr: [
      'ألا يتجاوز حجم الأعمال السنوي للمشروع الحد الأقصى المقرر قانوناً للمشروعات المتوسطة والصغيرة.',
      'الحصول على شهادة تصنيف المشروع من جهاز تنمية المشروعات المتوسطة والصغيرة ومتناهية الصغر.',
      'تقديم طلب الخضوع للمعاملة الضريبية المبسطة عبر البوابة الإلكترونية لمصلحة الضرائب المصرية.'
    ],
    documentsAr: ['بطاقة الرقم القومي للممول', 'البطاقة الضريبية والسجل التجاري', 'شهادة تصنيف جهاز تنمية المشروعات (MSMEDA)'],
    stepsAr: ['التسجيل في جهاز تنمية المشروعات للحصول على شهادة التصنيف', 'الدخول إلى منظومة الضرائب الإلكترونية', 'تقديم إقرار المعاملة المبسطة السنوي'],
    referenceAr: 'قانون تنمية المشروعات رقم 152 لسنة 2020 ولائحته التنفيذية',
    referenceUrl: 'https://www.eta.gov.eg',
    lastUpdated: '2026-01-15'
  },
  {
    id: 'fac-dispute',
    category: 'disputes',
    categoryLabelAr: 'التسويات والمنازعات الضريبية',
    categoryLabelEn: 'Tax Settlements & Disputes',
    status: 'confirmed',
    validUntil: 'طبقاً للمواعيد المعلنة بالقانون',
    titleAr: 'آليات إنهاء المنازعات الضريبية وتبسيط تسوية الملفات القديمة',
    titleEn: 'Tax Dispute Resolution & Legacy File Settlement Mechanisms',
    summaryAr: 'تيسير إنهاء المنازعات المنظورة أمام لجان الطعن والمحاكم بسرعة ويسر، وتقسيط المستحقات الضريبية وفق ضوابط محددة.',
    summaryEn: 'Facilitating rapid resolution of tax disputes pending before appeal committees and courts with installment options.',
    conditionsAr: [
      'وجود نزاع ضريبي قائم أمام لجان الطعن الضريبي أو المحاكم.',
      'تقديم طلب إنهاء النزاع إلى المأمورية المختصة أو اللجنة الفنية قبل صدور حكم نهائي.'
    ],
    documentsAr: ['طلب إنهاء المنازعة المعتمد', 'ما يفيد قيد النزاع أمام اللجنة أو المحكمة', 'صورة البطاقة الضريبية وتوكيل رسمي إن وجد'],
    stepsAr: ['تقديم طلب إنهاء النزاع إلكترونياً أو بالمأمورية المختصة', 'حضور جلسة التسوية مع اللجنة الفنية', 'اعتماد محضر الاتفاق وسداد المستحقات أو جدولتها'],
    referenceAr: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020 وتعديلاته وحزمة التيسيرات الضريبية',
    referenceUrl: 'https://www.mof.gov.eg',
    lastUpdated: '2026-02-01'
  },
  {
    id: 'fac-einvoice',
    category: 'registration',
    categoryLabelAr: 'التسجيل والإقرارات الضريبية',
    categoryLabelEn: 'Registration & E-Filing',
    status: 'confirmed',
    validUntil: 'مستمر ومفعّل إلكترونياً',
    titleAr: 'التسجيل بالمنظومة الضريبية الإلكترونية والفاتورة والإيصال الإلكتروني',
    titleEn: 'Unified E-Tax Portal, E-Invoice & E-Receipt Integration',
    summaryAr: 'تقديم الإقرارات الضريبية إلكترونياً على مدار 24 ساعة وتيسير رد ضريبة القيمة المضافة للجهات المستحقة إلكترونياً.',
    summaryEn: '24/7 digital tax filing, automated VAT refund processing, and streamlined e-invoicing onboarding.',
    conditionsAr: [
      'أن يكون للممول رقم تسجيل ضريبي مفعّل.',
      'توفير التوقيع أو الختم الإلكتروني للشركات والكيانات الاعتبارية.'
    ],
    documentsAr: ['البطاقة الضريبية السارية', 'السجل التجاري أو ترخيص مزاولة النشاط', 'شهادة الختم الإلكتروني (للشركات)'],
    stepsAr: ['إنشاء حساب ممول على بوابة مصلحة الضرائب المصرية', 'ربط رقم التسجيل الضريبي بالحساب', 'تفعيل منظومة الفاتورة أو الإيصال الإلكتروني'],
    referenceAr: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020',
    referenceUrl: 'https://www.eta.gov.eg',
    lastUpdated: '2026-01-20'
  },
  {
    id: 'fac-invest',
    category: 'corporates',
    categoryLabelAr: 'الشركات والمستثمرين',
    categoryLabelEn: 'Corporates & Investors',
    status: 'review_needed',
    validUntil: 'يتطلب التحقق من شهادة الاستثمار',
    titleAr: 'الحوافز الضريبية الخاصة والعامة للاستثمار والقطاعات الاستراتيجية',
    titleEn: 'General & Special Investment Tax Incentives (Law No. 72 of 2017)',
    summaryAr: 'خصم نسبة من التكاليف الاستثمارية من صافي الأرباح الخاضعة للضريبة للمشروعات الجديدة والتوسعات وفق القطاع والنطاق الجغرافي.',
    summaryEn: 'Deduction of a percentage of investment costs from net taxable profits for eligible new projects and expansions.',
    conditionsAr: [
      'تأسيس شركة أو منشأة جديدة لمزاولة أحد الأنشطة المشمولة بحوافز قانون الاستثمار.',
      'إمساك حسابات منتظمة وتحديد التكلفة الاستثمارية بدقة.',
      'الحصول على شهادة التمتع بالحوافز من الهيئة العامة للاستثمار والمناطق الحرة (GAFI).'
    ],
    documentsAr: ['السجل التجاري وعقد التأسيس', 'شهادة التمتع بالحوافز الضريبية من هيئة الاستثمار', 'القوائم المالية المعتمدة من مراقب حسابات'],
    stepsAr: ['التقدم للهيئة العامة للاستثمار للحصول على شهادة الحوافز', 'تقديم الشهادة لمأمورية الضرائب المختصة', 'إدراج الخصم الاستثماري بالإقرار الضريبي السنوي'],
    referenceAr: 'قانون الاستثمار رقم 72 لسنة 2017 وتعديلاته',
    referenceUrl: 'https://www.gafi.gov.eg',
    lastUpdated: '2026-01-10'
  },
  {
    id: 'fac-individuals',
    category: 'individuals',
    categoryLabelAr: 'الأفراد والممولين',
    categoryLabelEn: 'Individuals & Professionals',
    status: 'confirmed',
    validUntil: 'سارٍ وفق شرائح الدخل المقررة',
    titleAr: 'تيسيرات أصحاب المهن الحرة والأفراد وتقديم الإقرارات المبسط',
    titleEn: 'Freelancers & Individual Taxpayers Simplified Filing',
    summaryAr: 'تسهيل إجراءات فتح الملف الضريبي لأصحاب المهن الحرة والتجارة الإلكترونية، مع الاستفادة من حد الإعفاء الضريبي المقرر قانوناً.',
    summaryEn: 'Streamlined tax file opening for freelancers and e-commerce individuals with statutory personal tax exemptions.',
    conditionsAr: [
      'مزاولة نشاط مهني أو تجاري أو تقديم خدمات عبر المنصات الرقمية.',
      'تقديم الإقرار الضريبي السنوي للأشخاص الطبيعيين في المواعيد القانونية (من 1 يناير حتى 31 مارس).'
    ],
    documentsAr: ['بطاقة الرقم القومي', 'عقد إيجار أو تمليك مقر النشاط (أو إثبات مزاولة النشاط)', 'ترخيص مزاولة المهنة إن وجد'],
    stepsAr: ['فتح الملف الضريبي عبر بوابة المصلحة أو المأمورية المختصة', 'تسجيل الإيرادات والمصروفات', 'تقديم الإقرار السنوي إلكترونياً'],
    referenceAr: 'قانون الضريبة على الدخل رقم 91 لسنة 2005 وتعديلاته',
    referenceUrl: 'https://www.eta.gov.eg',
    lastUpdated: '2026-02-10'
  }
];

const INITIAL_FAQS = [
  {
    id: 'faq-1',
    category: 'عام',
    qAr: 'ما المقصود بحزمة التيسيرات الضريبية؟',
    aAr: 'هي مجموعة من الإجراءات والتعديلات التشريعية والتنفيذية التي أطلقتها وزارة المالية ومصلحة الضرائب المصرية لتبسيط التعاملات الضريبية، وتخفيف الأعباء الإدارية، وتقديم نظام ضريبي مبسط للمشروعات الصغيرة، وتسريع إنهاء المنازعات الضريبية.',
    ref: 'وزارة المالية المصرية - دليل التيسيرات الضريبية'
  },
  {
    id: 'faq-2',
    category: 'المشروعات الصغيرة',
    qAr: 'ما الفرق بين النظام الضريبي المبسط والنظام العام؟',
    aAr: 'النظام الضريبي المبسط (قانون 152 لسنة 2020) يحسب الضريبة كنسبة مبسطة أو مبلغ قطعي بناءً على رقم الأعمال السنوي دون اشتراط دفاتر وحسابات معقدة، بينما النظام العام (قانون 91 لسنة 2005) يحاسب الممول على صافي الربح الفعلي بعد خصم التكاليف والمصروفات المؤيدة بمستندات.',
    ref: 'قانون 152 لسنة 2020 وقانون 91 لسنة 2005'
  },
  {
    id: 'faq-3',
    category: 'الإجراءات',
    qAr: 'ما مواعيد تقديم الإقرارات الضريبية السنوية؟',
    aAr: 'للأشخاص الطبيعيين (الأفراد): من 1 يناير حتى 31 مارس من كل عام. وللأشخاص الاعتبارية (الشركات): من 1 يناير حتى 30 أبريل من كل عام (أو خلال 4 أشهر من تاريخ انتهاء السنة المالية).',
    ref: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020'
  },
  {
    id: 'faq-4',
    category: 'الخصوصية والأمان',
    qAr: 'هل يطلب المساعد الذكي الرقم القومي أو رقم التسجيل الضريبي؟',
    aAr: 'لا. التزاماً بقانون حماية البيانات الشخصية رقم 151 لسنة 2020 وأحكام سرية البيانات الضريبية، لا يطلب المساعد الذكي أي بيانات تعريفية حساسة، وتظل جميع الإجابات إرشادية عامة.',
    ref: 'قانون حماية البيانات الشخصية رقم 151 لسنة 2020'
  }
];

const OFFICIAL_LAWS = [
  { code: 'قانون 206 لسنة 2020', title: 'قانون الإجراءات الضريبية الموحد وتعديلاته', authority: 'مصلحة الضرائب المصرية', url: 'https://www.eta.gov.eg' },
  { code: 'قانون 152 لسنة 2020', title: 'قانون تنمية المشروعات المتوسطة والصغيرة ومتناهية الصغر', authority: 'جهاز تنمية المشروعات / وزارة المالية', url: 'https://www.mof.gov.eg' },
  { code: 'قانون 91 لسنة 2005', title: 'قانون الضريبة على الدخل وتعديلاته', authority: 'مصلحة الضرائب المصرية', url: 'https://www.eta.gov.eg' },
  { code: 'قانون 67 لسنة 2016', title: 'قانون الضريبة على القيمة المضافة وتعديلاته', authority: 'مصلحة الضرائب المصرية', url: 'https://www.eta.gov.eg' },
  { code: 'قانون 72 لسنة 2017', title: 'قانون الاستثمار ولائحته التنفيذية', authority: 'الهيئة العامة للاستثمار والمناطق الحرة', url: 'https://www.gafi.gov.eg' }
];

const PROCEDURE_GUIDES = [
  {
    id: 'proc-1',
    title: 'دليل التسجيل الضريبي وفتح ملف ممول',
    duration: '15 - 30 دقيقة إلكترونياً',
    steps: [
      'الدخول إلى البوابة الإلكترونية لمصلحة الضرائب المصرية (www.eta.gov.eg).',
      'اختيار خدمة "تسجيل ممول جديد" وتحديد كيان الممول (فردي / شركة).',
      'إدخال بيانات النشاط وعنوان المقر وتفاصيل الاتصال الأساسية.',
      'إرفاق المستندات الداعمة (بطاقة الرقم القومي، عقد الإيجار أو التمليك، السجل التجاري للشركات).',
      'استلام إشعار التسجيل واستخراج البطاقة الضريبية برقم التسجيل الموحد (9 أرقام).'
    ]
  },
  {
    id: 'proc-2',
    title: 'دليل تقديم الإقرار الضريبي الإلكتروني',
    duration: '20 دقيقة',
    steps: [
      'تسجيل الدخول إلى حسابك على منظومة الإقرارات الإلكترونية الموحدة.',
      'اختيار نوع الإقرار المناسب (إقرار دخل أفراد / شركات / قيمة مضافة).',
      'مراجعة بيانات الإيرادات والمصروفات أو رقم الأعمال (في حالة النظام المبسط).',
      'اعتماد الإقرار وسداد الضريبة المستحقة إلكترونياً عبر وسائل الدفع الحكومية المعتمدة.'
    ]
  },
  {
    id: 'proc-3',
    title: 'دليل الانضمام لمنظومة الفاتورة والإيصال الإلكتروني',
    duration: '1 - 3 أيام عمل',
    steps: [
      'استخراج شهادة التوقيع أو الختم الإلكتروني من إحدى الجهات المعتمدة.',
      'التسجيل الذاتي عبر بوابة الفاتورة الإلكترونية أو التوجه لمركز كبار/متوسطي الممولين للدعم الفني.',
      'تسجيل أكواد السلع والخدمات (EGS / GS1) على البوابة.',
      'بدء إصدار الفواتير أو الإيصالات الإلكترونية من خلال البوابة أو نظام ERP.'
    ]
  }
];

// ============================================================================
// 2. المكون الرئيسي للتطبيق
// ============================================================================
function App() {
  // الحالة العامة واللغة والمسار (خارجي للممولين / داخلي للموظفين)
  const [lang, setLang] = useState('ar');
  const [portalMode, setPortalMode] = useState('external'); // 'external' | 'internal'
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // البحث الشامل داخل الموقع
  const [globalSearch, setGlobalSearch] = useState('');
  const [showSearchModal, setShowSearchModal] = useState(false);

  // بيانات قاعدة المعرفة القابلة للتحديث من لوحة الإدارة
  const [facilitations, setFacilitations] = useState(() => {
    const saved = localStorage.getItem('eta_facilitations');
    return saved ? JSON.parse(saved) : INITIAL_FACILITATIONS;
  });
  const [faqs, setFaqs] = useState(() => {
    const saved = localStorage.getItem('eta_faqs');
    return saved ? JSON.parse(saved) : INITIAL_FAQS;
  });
  const [escalatedTickets, setEscalatedTickets] = useState(() => {
    const saved = localStorage.getItem('eta_tickets');
    return saved ? JSON.parse(saved) : [];
  });
  const [frequentQueries, setFrequentQueries] = useState([
    { query: 'ما هي التيسيرات المتاحة للمشروعات الصغيرة؟', count: 142 },
    { query: 'كيف يمكنني تسوية الموقف الضريبي؟', count: 98 },
    { query: 'الفرق بين النظام الضريبي المبسط والعام', count: 86 },
    { query: 'مواعيد تقديم الإقرارات الضريبية السنوية', count: 74 }
  ]);

  // حالة المستخدم والملفات المحفوظة (بدون أي بيانات ضريبية حساسة)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('eta_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem('eta_saved_ids');
    return saved ? JSON.parse(saved) : ['fac-152'];
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'

  // إعداد مفتاح Gemini API اختياري في الجلسة فقط (لا يُخزن في الكود المصدري)
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [showApiSettings, setShowApiSettings] = useState(false);

  // حفظ التحديثات في localStorage
  useEffect(() => {
    localStorage.setItem('eta_facilitations', JSON.stringify(facilitations));
  }, [facilitations]);

  useEffect(() => {
    localStorage.setItem('eta_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('eta_tickets', JSON.stringify(escalatedTickets));
  }, [escalatedTickets]);

  useEffect(() => {
    localStorage.setItem('eta_saved_ids', JSON.stringify(savedIds));
  }, [savedIds]);

  const isRtl = lang === 'ar';

  const toggleSaveItem = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLogout = () => {
    localStorage.removeItem('eta_user');
    setCurrentUser(null);
    setActiveTab('home');
  };

  // نتائج البحث الفوري الشامل
  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return { facs: [], faqs: [], laws: [] };
    return {
      facs: facilitations.filter(
        (f) =>
          f.titleAr.toLowerCase().includes(q) ||
          f.summaryAr.toLowerCase().includes(q) ||
          f.referenceAr.toLowerCase().includes(q)
      ),
      faqs: faqs.filter(
        (item) =>
          item.qAr.toLowerCase().includes(q) ||
          item.aAr.toLowerCase().includes(q)
      ),
      laws: OFFICIAL_LAWS.filter(
        (l) =>
          l.code.toLowerCase().includes(q) ||
          l.title.toLowerCase().includes(q)
      )
    };
  }, [globalSearch, facilitations, faqs]);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home', icon: Landmark },
    { id: 'assistant', labelAr: 'المساعد الذكي', labelEn: 'AI Assistant', icon: Sparkles },
    { id: 'facilitations', labelAr: 'مكتبة التيسيرات', labelEn: 'Facilitations', icon: BookOpen },
    { id: 'procedures', labelAr: 'دليل الإجراءات', labelEn: 'Procedures', icon: FileText },
    { id: 'eligibility', labelAr: 'اختبار الأهلية', labelEn: 'Eligibility Check', icon: CheckCircle2 },
    { id: 'laws', labelAr: 'القوانين والمصادر', labelEn: 'Laws & Sources', icon: Scale },
    { id: 'faq', labelAr: 'الأسئلة الشائعة', labelEn: 'FAQ', icon: HelpCircle },
    { id: 'dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'contact', labelAr: 'اتصل بنا', labelEn: 'Contact Us', icon: PhoneCall }
  ];

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* الشريط العلوي الحكومي: التبديل بين المسار الخارجي والداخلي واللغة */}
      <div className="bg-[#06182C] text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
            <span>
              {isRtl
                ? 'منصة إرشادية داعمة للممولين والمستثمرين — متوافقة مع قانون حماية البيانات رقم 151 لسنة 2020'
                : 'Advisory Platform for Taxpayers & Investors — Compliant with Data Protection Law No. 151/2020'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* التبديل بين المسار الخارجي (الممولين) والمسار الداخلي (موظفي المصلحة) */}
            <div className="flex items-center bg-[#0A2540] rounded-lg p-0.5 border border-slate-700">
              <button
                onClick={() => setPortalMode('external')}
                className={`px-2.5 py-1 rounded-md transition flex items-center gap-1 ${
                  portalMode === 'external'
                    ? 'bg-[#C5A059] text-[#0A2540] font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{isRtl ? 'بوابة الممولين' : 'Taxpayers Portal'}</span>
              </button>
              <button
                onClick={() => setPortalMode('internal')}
                className={`px-2.5 py-1 rounded-md transition flex items-center gap-1 ${
                  portalMode === 'internal'
                    ? 'bg-sky-500 text-white font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>{isRtl ? 'مساعد موظفي الخدمة' : 'Staff Support Mode'}</span>
              </button>
            </div>

            {/* زر اللغة */}
            <button
              onClick={() => setLang(isRtl ? 'en' : 'ar')}
              className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-md text-white transition"
            >
              <Globe className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{isRtl ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* شريط التنقل الرئيسي (Header) */}
      <header className="bg-[#0A2540] text-white sticky top-0 z-40 shadow-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* الشعار واسم المنصة */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C5A059] to-amber-600 flex items-center justify-center text-[#0A2540] shadow-md group-hover:scale-105 transition">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-base md:text-lg leading-tight text-white">
                {isRtl ? 'مساعد ذكي للتيسيرات الضريبية' : 'Smart Tax Facilitation Assistant'}
              </h1>
              <p className="text-[11px] text-sky-300">
                {isRtl ? 'Tax Assistant | خدمات الممولين والمستثمرين' : 'Taxpayers & Investors Digital Guide'}
              </p>
            </div>
          </div>

          {/* أدوات البحث وتسجيل الدخول */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearchModal(true)}
              className="flex items-center gap-2 bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-lg text-sm border border-slate-700 transition"
              title={isRtl ? 'بحث في المنصة' : 'Search Platform'}
            >
              <Search className="w-4 h-4 text-[#C5A059]" />
              <span className="hidden sm:inline">{isRtl ? 'بحث سريع...' : 'Quick Search...'}</span>
            </button>

            <button
              onClick={() => setShowApiSettings(true)}
              className={`p-2 rounded-lg border transition ${
                geminiApiKey
                  ? 'bg-emerald-900/50 border-emerald-500 text-emerald-300'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
              }`}
              title={isRtl ? 'إعدادات ربط الذكاء الاصطناعي' : 'AI Connection Settings'}
            >
              <Key className="w-4 h-4" />
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                <User className="w-4 h-4 text-[#C5A059]" />
                <span className="text-xs font-semibold hidden md:inline">{currentUser.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-rose-400 hover:text-rose-300 p-1"
                  title={isRtl ? 'تسجيل الخروج' : 'Logout'}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setAuthMode('login');
                  setShowAuthModal(true);
                }}
                className="flex items-center gap-1.5 bg-[#C5A059] hover:bg-amber-500 text-[#0A2540] font-bold px-3.5 py-2 rounded-lg text-sm transition shadow"
              >
                <LogIn className="w-4 h-4" />
                <span>{isRtl ? 'دخول' : 'Login'}</span>
              </button>
            )}
          </div>
        </div>

        {/* قائمة الأقسام الرئيسية */}
        <nav className="bg-[#0F3154] border-t border-slate-800/80 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 py-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
                    active
                      ? 'bg-white text-[#0A2540] shadow-sm'
                      : 'text-slate-200 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#C5A059]' : 'text-sky-300'}`} />
                  <span>{isRtl ? item.labelAr : item.labelEn}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* شريط تنبيه وضع الموظفين الداخلي عند تفعيله */}
      {portalMode === 'internal' && (
        <div className="bg-sky-900 text-white px-4 py-2.5 text-xs sm:text-sm border-b border-sky-700">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-sky-300" />
              <span className="font-bold">
                {isRtl
                  ? 'وضع المساندة الداخلية لموظفي الإدارة العامة لخدمات المستثمرين:'
                  : 'Internal Staff Support Mode (Investor Services Dept):'}
              </span>
              <span className="text-sky-200">
                {isRtl
                  ? 'يعرض السند القانوني المباشر ونقاط التحقق السريعة وزر نسخ الرد الرسمي للمستثمرين.'
                  : 'Displays direct legal citations, verification checklists, and one-click official response copy.'}
              </span>
            </div>
            <span className="bg-sky-950 px-2.5 py-0.5 rounded text-sky-300 border border-sky-700">
              {isRtl ? `التذاكر المحالة: ${escalatedTickets.length}` : `Escalated Tickets: ${escalatedTickets.length}`}
            </span>
          </div>
        </div>
      )}

      {/* المحتوى الرئيسي المتغير حسب الصفحة */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <HomePage
            isRtl={isRtl}
            setActiveTab={setActiveTab}
            facilitations={facilitations}
            portalMode={portalMode}
          />
        )}

        {activeTab === 'assistant' && (
          <SmartAssistantPage
            isRtl={isRtl}
            portalMode={portalMode}
            facilitations={facilitations}
            faqs={faqs}
            geminiApiKey={geminiApiKey}
            onOpenApiSettings={() => setShowApiSettings(true)}
            onEscalate={(ticket) => setEscalatedTickets((prev) => [ticket, ...prev])}
            onRecordQuery={(q) =>
              setFrequentQueries((prev) => {
                const exists = prev.find((item) => item.query === q);
                if (exists) {
                  return prev.map((item) =>
                    item.query === q ? { ...item, count: item.count + 1 } : item
                  );
                }
                return [{ query: q, count: 1 }, ...prev].slice(0, 8);
              })
            }
          />
        )}

        {activeTab === 'facilitations' && (
          <FacilitationsLibraryPage
            isRtl={isRtl}
            facilitations={facilitations}
            savedIds={savedIds}
            onToggleSave={toggleSaveItem}
            portalMode={portalMode}
          />
        )}

        {activeTab === 'procedures' && (
          <ProceduresGuidePage isRtl={isRtl} setActiveTab={setActiveTab} />
        )}

        {activeTab === 'eligibility' && (
          <EligibilityQuizPage isRtl={isRtl} facilitations={facilitations} setActiveTab={setActiveTab} />
        )}

        {activeTab === 'laws' && <LawsAndSourcesPage isRtl={isRtl} />}

        {activeTab === 'faq' && <FaqPage isRtl={isRtl} faqs={faqs} />}

        {activeTab === 'dashboard' && (
          <DashboardPage
            isRtl={isRtl}
            currentUser={currentUser}
            facilitations={facilitations}
            setFacilitations={setFacilitations}
            faqs={faqs}
            setFaqs={setFaqs}
            savedIds={savedIds}
            onToggleSave={toggleSaveItem}
            frequentQueries={frequentQueries}
            escalatedTickets={escalatedTickets}
            setEscalatedTickets={setEscalatedTickets}
            onOpenAuth={() => setShowAuthModal(true)}
          />
        )}

        {activeTab === 'contact' && <ContactPage isRtl={isRtl} />}
      </main>

      {/* تذييل الصفحة (Footer) */}
      <footer className="bg-[#0A2540] text-slate-300 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-base mb-2">
              <Landmark className="w-5 h-5 text-[#C5A059]" />
              <span>{isRtl ? 'مساعد ذكي للتيسيرات الضريبية' : 'Smart Tax Facilitation Assistant'}</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {isRtl
                ? '«معاً نحو فهم أسهل للتيسيرات الضريبية وخدمات أكثر كفاءة للممولين والمستثمرين». منصة استرشادية رقمية تعتمد على التشريعات والتعليمات الصادرة عن وزارة المالية ومصلحة الضرائب المصرية.'
                : 'Towards easier understanding of tax facilitations and more efficient services for taxpayers and investors.'}
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-2">{isRtl ? 'روابط رسمية معتمدة' : 'Official Links'}</h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="https://www.eta.gov.eg" target="_blank" rel="noreferrer" className="hover:text-[#C5A059] flex items-center gap-1">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'مصلحة الضرائب المصرية (ETA)' : 'Egyptian Tax Authority (ETA)'}</span>
                </a>
              </li>
              <li>
                <a href="https://www.mof.gov.eg" target="_blank" rel="noreferrer" className="hover:text-[#C5A059] flex items-center gap-1">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'وزارة المالية المصرية (MOF)' : 'Ministry of Finance (MOF)'}</span>
                </a>
              </li>
              <li>
                <a href="https://www.gafi.gov.eg" target="_blank" rel="noreferrer" className="hover:text-[#C5A059] flex items-center gap-1">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'الهيئة العامة للاستثمار والمناطق الحرة (GAFI)' : 'General Authority for Investment (GAFI)'}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-2">{isRtl ? 'إخلاء المسؤولية والخصوصية' : 'Disclaimer & Privacy'}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isRtl
                ? 'جميع المعلومات الواردة في المنصة استرشادية للتوعية ولا تُعد فتوى ضريبية أو قراراً ملزماً. لا تقم بإدخال الرقم القومي أو رقم التسجيل الضريبي في المحادثة.'
                : 'All information provided is advisory and does not constitute a binding tax ruling. Never share your National ID or Tax Registration Number.'}
            </p>
          </div>
        </div>
      </footer>

      {/* نافذة البحث الشامل */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-start justify-center pt-16 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#0A2540]" />
              <input
                type="text"
                autoFocus
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={isRtl ? 'ابحث عن قانون، تيسير ضريبي، أو سؤال شائع...' : 'Search laws, facilitations, or FAQs...'}
                className="flex-1 outline-none text-sm"
              />
              <button onClick={() => setShowSearchModal(false)} className="p-1 hover:bg-slate-100 rounded-lg">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto space-y-4">
              {!globalSearch.trim() ? (
                <p className="text-center text-slate-400 text-sm py-6">
                  {isRtl ? 'اكتب كلمة للبحث الفوري في مكتبة التيسيرات والقوانين والأسئلة الشائعة...' : 'Type a keyword to search across the platform...'}
                </p>
              ) : (
                <>
                  {searchResults.facs.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-500 mb-2">{isRtl ? 'التيسيرات الضريبية' : 'Facilitations'}</h4>
                      <div className="space-y-2">
                        {searchResults.facs.map((f) => (
                          <div
                            key={f.id}
                            onClick={() => {
                              setActiveTab('facilitations');
                              setShowSearchModal(false);
                            }}
                            className="p-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 cursor-pointer"
                          >
                            <div className="font-bold text-sm text-[#0A2540]">{f.titleAr}</div>
                            <div className="text-xs text-slate-600 mt-1">{f.summaryAr}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.faqs.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-500 mb-2">{isRtl ? 'الأسئلة الشائعة' : 'FAQs'}</h4>
                      <div className="space-y-2">
                        {searchResults.faqs.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => {
                              setActiveTab('faq');
                              setShowSearchModal(false);
                            }}
                            className="p-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 cursor-pointer"
                          >
                            <div className="font-bold text-sm text-[#0A2540]">{item.qAr}</div>
                            <div className="text-xs text-slate-600 mt-1">{item.aAr}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults.facs.length === 0 && searchResults.faqs.length === 0 && (
                    <p className="text-center text-slate-500 text-sm py-6">
                      {isRtl ? 'لا توجد نتائج مطابقة، يمكنك طرح سؤالك مباشرة على المساعد الذكي.' : 'No matching results found. Try asking the AI Assistant.'}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* نافذة إعداد مفتاح Gemini API اختياري للجلسة */}
      {showApiSettings && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 font-bold text-[#0A2540]">
                <Key className="w-5 h-5 text-[#C5A059]" />
                <span>{isRtl ? 'إعداد الربط الذكي (Gemini API)' : 'Gemini API Connection'}</span>
              </div>
              <button onClick={() => setShowApiSettings(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {isRtl
                ? 'يعمل المساعد حالياً بقاعدة المعرفة الضريبية المحلية الموثقة تلقائياً. إذا أردت تفعيل التوليد اللغوي المتقدم عبر Gemini API في هذه الجلسة فقط (دون تخزين المفتاح في الكود)، أدخل المفتاح أدناه:'
                : 'The assistant runs on the verified local tax knowledge base by default. Optionally enter a Gemini API key for this session only:'}
            </p>
            <input
              type="password"
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm mb-4 outline-none focus:border-[#0A2540]"
            />
            <div className="flex justify-end gap-2">
              {geminiApiKey && (
                <button
                  onClick={() => setGeminiApiKey('')}
                  className="px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded-lg font-semibold"
                >
                  {isRtl ? 'مسح المفتاح' : 'Clear Key'}
                </button>
              )}
              <button
                onClick={() => setShowApiSettings(false)}
                className="px-5 py-2 bg-[#0A2540] text-white rounded-xl text-xs font-bold hover:bg-slate-800"
              >
                {isRtl ? 'حفظ وإغلاق' : 'Save & Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* نافذة تسجيل الدخول / إنشاء حساب */}
      {showAuthModal && (
        <AuthModal
          isRtl={isRtl}
          mode={authMode}
          setMode={setAuthMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={(user) => {
            localStorage.setItem('eta_user', JSON.stringify(user));
            setCurrentUser(user);
            setShowAuthModal(false);
          }}
        />
      )}
    </div>
  );
}

// ============================================================================
// 3. الصفحة الرئيسية (HomePage)
// ============================================================================
function HomePage({ isRtl, setActiveTab, facilitations, portalMode }) {
  return (
    <div className="space-y-8">
      {/* قسم البطل (Hero Section) */}
      <section className="bg-gradient-to-br from-[#0A2540] via-[#103860] to-[#1E6091] text-white rounded-3xl p-6 md:p-12 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-xs text-amber-300 font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>
              {portalMode === 'internal'
                ? isRtl
                  ? 'نظام المساندة الفورية لموظفي خدمات المستثمرين'
                  : 'Investor Services Staff Instant Support System'
                : isRtl
                ? 'منصة التحول الرقمي لخدمة الممولين والمستثمرين'
                : 'Digital Transformation Platform for Taxpayers & Investors'}
            </span>
          </div>

          <h2 className="text-2xl md:text-4xl font-extrabold leading-snug">
            {isRtl
              ? 'مساعد ذكي للتيسيرات الضريبية'
              : 'Smart Tax Facilitation Assistant'}
          </h2>

          <p className="text-amber-300 font-bold text-base md:text-lg">
            {isRtl
              ? '«معاً نحو فهم أسهل للتيسيرات الضريبية وخدمات أكثر كفاءة للممولين والمستثمرين»'
              : '"Together towards easier understanding of tax facilitations and more efficient services"'}
          </p>

          <p className="text-slate-200 text-sm md:text-base leading-relaxed">
            {isRtl
              ? 'منصة تفاعلية مدعومة بالذكاء الاصطناعي وقاعدة معرفة ضريبية موثقة لمساعدتك على فهم حزمة التيسيرات الضريبية المصرية، وشروط الاستفادة منها، والمستندات المطلوبة، وخطوات التنفيذ بدقة ووضوح على مدار الساعة.'
              : 'An interactive AI-powered platform backed by verified Egyptian tax legislation to help you understand tax facilitations, eligibility criteria, required documents, and step-by-step procedures 24/7.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('assistant')}
              className="flex items-center gap-2 bg-[#C5A059] hover:bg-amber-500 text-[#0A2540] font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-5 h-5" />
              <span>{isRtl ? 'ابدأ المحادثة الآن' : 'Start Chat Now'}</span>
            </button>

            <button
              onClick={() => setActiveTab('facilitations')}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-6 py-3.5 rounded-xl transition"
            >
              <BookOpen className="w-5 h-5 text-sky-300" />
              <span>{isRtl ? 'استكشف التيسيرات الضريبية' : 'Explore Facilitations'}</span>
            </button>

            <button
              onClick={() => setActiveTab('eligibility')}
              className="flex items-center gap-2 bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/30 font-bold px-5 py-3.5 rounded-xl transition"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>{isRtl ? 'اختبر أهليتك للتيسيرات' : 'Check Your Eligibility'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* بطاقات أبرز الخدمات التفاعلية */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            tab: 'assistant',
            icon: Sparkles,
            titleAr: 'المساعد الذكي التفاعلي',
            descAr: 'اطرح استفسارك باللغة العربية أو الإنجليزية واحصل على إجابة موثقة بالمصدر وتاريخ السريان.',
            color: 'text-amber-600 bg-amber-50'
          },
          {
            tab: 'facilitations',
            icon: BookOpen,
            titleAr: 'مكتبة التيسيرات والحوافز',
            descAr: 'استعرض كافة التيسيرات مصنفة حسب حجم النشاط ونوع المنشأة مع الشروط والمستندات.',
            color: 'text-sky-700 bg-sky-50'
          },
          {
            tab: 'eligibility',
            icon: Calculator,
            titleAr: 'اختبار الأهلية والحاسبة',
            descAr: 'أجب عن 5 أسئلة بسيطة لتحديد التيسيرات المناسبة لحالتك والخطوات المقترحة.',
            color: 'text-emerald-700 bg-emerald-50'
          },
          {
            tab: 'procedures',
            icon: FileText,
            titleAr: 'دليل الإجراءات خطوة بخطوة',
            descAr: 'خطوات واضحة للتسجيل الضريبي، تقديم الإقرارات، والانضمام للفاتورة الإلكترونية.',
            color: 'text-indigo-700 bg-indigo-50'
          }
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={() => setActiveTab(card.tab)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#C5A059] transition cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className={`w-11 h-11 rounded-xl ${card.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-[#0A2540] mb-2">{card.titleAr}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{card.descAr}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1E6091]">
                <span>{isRtl ? 'انتقل للخدمة' : 'Open Service'}</span>
                <ArrowLeft className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </section>

      {/* معاينة أحدث التيسيرات المعتمدة */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-extrabold text-lg text-[#0A2540]">
              {isRtl ? 'أبرز التيسيرات الضريبية المتاحة حالياً' : 'Featured Active Tax Facilitations'}
            </h3>
            <p className="text-xs text-slate-500">
              {isRtl ? 'محدثة وفق التشريعات والتعليمات الرسمية السارية' : 'Updated according to active official regulations'}
            </p>
          </div>
          <button
            onClick={() => setActiveTab('facilitations')}
            className="text-xs font-bold text-[#1E6091] hover:underline"
          >
            {isRtl ? 'عرض الكل ←' : 'View All →'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {facilitations.slice(0, 3).map((item) => (
            <div key={item.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 mb-2">
                  {isRtl ? item.categoryLabelAr : item.categoryLabelEn}
                </span>
                <h4 className="font-bold text-sm text-[#0A2540] mb-2">
                  {isRtl ? item.titleAr : item.titleEn}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {isRtl ? item.summaryAr : item.summaryEn}
                </p>
              </div>
              <div className="text-[11px] text-slate-500 border-t border-slate-200 pt-2 flex items-center justify-between">
                <span>{item.referenceAr.slice(0, 32)}...</span>
                <span className="text-emerald-700 font-semibold">{item.lastUpdated}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 4. صفحة المساعد الذكي التفاعلي (SmartAssistantPage)
// ============================================================================
function SmartAssistantPage({
  isRtl,
  portalMode,
  facilitations,
  faqs,
  geminiApiKey,
  onOpenApiSettings,
  onEscalate,
  onRecordQuery
}) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      textAr:
        'مرحباً بك في «المساعد الذكي للتيسيرات الضريبية». يمكنك سؤالي باللغة العربية الفصحى أو العامية المصرية أو الإنجليزية حول حزمة التيسيرات الضريبية، شروط الاستفادة، المستندات المطلوبة، أو إجراءات التسجيل والتسوية.\n\n⚠️ تنبيه خصوصية: يرجى عدم إدخال الرقم القومي أو رقم التسجيل الضريبي في المحادثة.',
      reference: 'قاعدة المعرفة الضريبية الموثقة - مصلحة الضرائب المصرية',
      validUntil: 'محدث لعام 2026',
      suggestions: [
        'ما المقصود بالتيسيرات الضريبية؟',
        'ما هي التيسيرات المتاحة للمشروعات الصغيرة؟',
        'كيف يمكنني تسوية الموقف الضريبي؟'
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFileName, setAttachedFileName] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sampleQuestions = [
    'ما المقصود بالتيسيرات الضريبية؟',
    'ما هي التيسيرات المتاحة للممولين؟',
    'كيف أستفيد من التسهيلات الضريبية؟',
    'ما المستندات المطلوبة للاستفادة من التيسيرات؟',
    'ما إجراءات التسجيل الضريبي؟',
    'كيف يمكنني تسوية الموقف الضريبي؟',
    'ما الفرق بين النظام الضريبي المبسط والنظام العام؟'
  ];

  // فحص رفض البيانات الحساسة (الرقم القومي 14 رقم أو رقم التسجيل 9 أرقام)
  const containsSensitiveData = (text) => {
    const digitsOnly = text.replace(/\D/g, '');
    return digitsOnly.length === 9 || digitsOnly.length === 14;
  };

  // محرك استدلال محلي موثق (يعمل دائماً حتى بدون مفتاح API)
  const generateLocalGroundedResponse = (query) => {
    const q = query.toLowerCase();

    if (containsSensitiveData(query)) {
      return {
        textAr:
          '⛔ حرصاً على خصوصيتك والتزاماً بقانون حماية البيانات الشخصية رقم 151 لسنة 2020 وأحكام سرية البيانات الضريبية، لا يقبل المساعد الذكي معالجة الرقم القومي أو رقم التسجيل الضريبي.\n\nيرجى إعادة طرح استفسارك بصيغة عامة (مثل: نوع النشاط أو حجم الأعمال التقريبي) وسأوافيك بالإرشادات الرسمية فوراً.',
        reference: 'قانون حماية البيانات الشخصية رقم 151 لسنة 2020',
        validUntil: 'سارٍ ومفعّل',
        notCovered: false,
        suggestions: [
          'ما هي التيسيرات المتاحة للمشروعات الصغيرة؟',
          'ما المستندات المطلوبة لفتح ملف ضريبي؟',
          'كيف يمكنني تسوية النزاع الضريبي؟'
        ]
      };
    }

    // مطابقة مع التيسيرات والأسئلة الشائعة
    if (q.includes('مقصود') || q.includes('يعني ايه') || q.includes('تيسيرات') && q.length < 35) {
      return {
        textAr:
          'المقصود بحزمة التيسيرات الضريبية هو مجموعة من الإجراءات والتشريعات التي أطلقتها وزارة المالية ومصلحة الضرائب المصرية لتبسيط المنظومة الضريبية، وتشمل:\n1. نظام ضريبي مبسط ومتكامل للمشروعات الصغيرة والمتوسطة ومتناهية الصغر.\n2. تيسير آليات إنهاء المنازعات الضريبية وتقسيط المستحقات.\n3. التوسع في الخدمات الإلكترونية ورد ضريبة القيمة المضافة.\n4. تخفيف الأعباء الإدارية وتوحيد الإجراءات.',
        reference: 'وزارة المالية ومصلحة الضرائب المصرية - حزمة التيسيرات الضريبية',
        validUntil: 'سارٍ وفق القرارات الوزارية المعلنة',
        suggestions: [
          'ما هي التيسيرات المتاحة للمشروعات الصغيرة؟',
          'كيف يمكنني تسوية الموقف الضريبي؟',
          'ما المستندات المطلوبة للاستفادة من التيسيرات؟'
        ]
      };
    }

    if (q.includes('صغير') || q.includes('متوسط') || q.includes('مبسط') || q.includes('152') || q.includes('فرق')) {
      const fac = facilitations.find((f) => f.id === 'fac-152');
      return {
        textAr: `النظام الضريبي المبسط (قانون 152 لسنة 2020) يتيح للمشروعات المتوسطة والصغيرة ومتناهية الصغر المحاسبة الضريبية المبسطة بناءً على حجم الأعمال السنوي دون اشتراط إمساك دفاتر معقدة، بعكس النظام العام الذي يحاسب على صافي الربح الفعلي.\n\n**شروط الاستفادة:**\n• ${fac.conditionsAr.join('\n• ')}\n\n**المستندات المطلوبة:**\n• ${fac.documentsAr.join('\n• ')}`,
        reference: fac.referenceAr,
        validUntil: fac.validUntil,
        suggestions: [
          'ما خطوات التقديم على النظام المبسط؟',
          'ما مواعيد تقديم الإقرارات الضريبية؟',
          'كيف أستخرج شهادة تصنيف المشروع؟'
        ]
      };
    }

    if (q.includes('تسوية') || q.includes('منازع') || q.includes('نزاع') || q.includes('طعن') || q.includes('موقف')) {
      const fac = facilitations.find((f) => f.id === 'fac-dispute');
      return {
        textAr: `لتسوية الموقف الضريبي أو إنهاء المنازعات القائمة أمام لجان الطعن أو المحاكم:\n\n**الخطوات العملية:**\n1. ${fac.stepsAr.join('\n2. ')}\n\n**المستندات المطلوبة:**\n• ${fac.documentsAr.join('\n• ')}`,
        reference: fac.referenceAr,
        validUntil: fac.validUntil,
        suggestions: [
          'ما المستندات المطلوبة لإنهاء المنازعة؟',
          'هل يمكن تقسيط المستحقات الضريبية؟',
          'ما هي قنوات التواصل مع الإدارة العامة لخدمات المستثمرين؟'
        ]
      };
    }

    if (q.includes('تسجيل') || q.includes('فتح ملف') || q.includes('مستندات') || q.includes('اجراءات') || q.includes('إجراءات')) {
      const fac = facilitations.find((f) => f.id === 'fac-einvoice');
      return {
        textAr: `إجراءات التسجيل الضريبي وفتح ملف ممول تتم إلكترونياً عبر بوابة مصلحة الضرائب المصرية:\n\n**المستندات الأساسية:**\n• ${fac.documentsAr.join('\n• ')}\n• عقد إيجار أو تمليك مقر النشاط مثبت التاريخ.\n\n**خطوات التنفيذ:**\n1. ${fac.stepsAr.join('\n2. ')}`,
        reference: fac.referenceAr,
        validUntil: fac.validUntil,
        suggestions: [
          'ما مواعيد تقديم الإقرارات الضريبية السنوية؟',
          'كيف أنضم لمنظومة الفاتورة الإلكترونية؟',
          'هل أستطيع الاستفادة من النظام الضريبي المبسط؟'
        ]
      };
    }

    // حالة سؤال خارج نطاق قاعدة المعرفة الموثقة -> الاعتذار بوضوح وإتاحة الإحالة لموظف
    return {
      textAr:
        'عذراً، هذا الاستفسار يتطلب فحصاً متخصصاً أو يخرج عن نطاق النصوص المتاحة حالياً في قاعدة المعرفة الموثقة للمساعد الذكي، وحرصاً على دقة المعلومات الضريبية لا يمكنني تقديم إجابة غير مؤكدة.\n\nيمكنك توضيح سؤالك أكثر، أو الضغط على زر **«إحالة المحادثة لموظف مختص»** أدناه ليقوم فريق الإدارة العامة لخدمات المستثمرين بمراجعته.',
      reference: 'سياسة الدقة والاعتماد على المصادر الرسمية فقط',
      validUntil: 'يتطلب مراجعة مختص',
      notCovered: true,
      suggestions: [
        'ما هي التيسيرات المتاحة للممولين؟',
        'ما إجراءات التسجيل الضريبي؟',
        'كيف يمكنني تسوية الموقف الضريبي؟'
      ]
    };
  };

  const handleSend = async (customText) => {
    const queryText = (customText ?? input).trim();
    if (!queryText) return;

    onRecordQuery(queryText);

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      textAr: attachedFileName ? `${queryText}\n📎 ملف مرفق: ${attachedFileName}` : queryText
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setAttachedFileName('');
    setIsTyping(true);

    // إذا أدخل المستخدم مفتاح Gemini API صالحاً في الجلسة، نستدعيه مع تقييده بقاعدة المعرفة
    if (geminiApiKey.trim()) {
      try {
        const kbContext = facilitations
          .map((f) => `- ${f.titleAr}: ${f.summaryAr} | المرجع: ${f.referenceAr} | السريان: ${f.validUntil}`)
          .join('\n');

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey.trim()}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `أنت المساعد الذكي للتيسيرات الضريبية التابع لسياق مصلحة الضرائب المصرية ووزارة المالية. أجب فقط بناءً على قاعدة المعرفة التالية ولا تخترع أي نسب أو قوانين. اذكر المرجع وتاريخ السريان وأوضح أن الإجابة استرشادية:\n${kbContext}\n\nسؤال المستخدم: ${queryText}`
                    }
                  ]
                }
              ]
            })
          }
        );

        const data = await res.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (aiText) {
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              textAr: aiText,
              reference: 'قاعدة المعرفة الضريبية الرسمية (مدعوم بـ Gemini API)',
              validUntil: 'محدث لعام 2026',
              suggestions: [
                'ما المستندات المطلوبة لهذا التيسير؟',
                'ما خطوات التقديم عبر البوابة الإلكترونية؟',
                'هل هناك شروط إضافية للاستفادة؟'
              ]
            }
          ]);
          setIsTyping(false);
          return;
        }
      } catch (err) {
        // التراجع الآمن لقاعدة المعرفة المحلية في حال تعذر الاتصال
      }
    }

    // الاستجابة من قاعدة المعرفة المحلية الموثقة
    setTimeout(() => {
      const reply = generateLocalGroundedResponse(queryText);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          ...reply
        }
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleEscalateConversation = () => {
    const summary = messages
      .slice(-4)
      .map((m) => `${m.role === 'user' ? 'المستفسر' : 'المساعد'}: ${m.textAr}`)
      .join(' | ');

    onEscalate({
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleString('ar-EG'),
      summary,
      status: 'قيد المراجعة من مختص خدمات المستثمرين'
    });

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: 'assistant',
        textAr:
          '✅ تم إنشاء تذكرة إحالة وتلخيص المحادثة بنجاح لإرسالها إلى موظف مختص بالإدارة العامة لخدمات المستثمرين. يمكنك متابعة حالة التذكرة من تبويب «لوحة التحكم».',
        reference: 'نظام الإحالة والدعم الفني - الإدارة العامة لخدمات المستثمرين',
        validUntil: 'تم التسجيل الآن'
      }
    ]);
  };

  const handleCopyText = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* الشريط الجانبي للأسئلة المقترحة */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-sm text-[#0A2540] mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>{isRtl ? 'أسئلة شائعة سريعة' : 'Quick Sample Questions'}</span>
          </h3>
          <div className="space-y-2">
            {sampleQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="w-full text-start text-xs p-2.5 rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-[#0A2540] border border-slate-200 transition"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-2">
          <div className="font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>{isRtl ? 'تنبيه قانوني وخصوصية' : 'Legal & Privacy Notice'}</span>
          </div>
          <p className="leading-relaxed">
            {isRtl
              ? 'جميع الإجابات استرشادية ومبنية على المصادر الرسمية المتاحة ولا تُعد فتوى ضريبية ملزمة. يرجى عدم مشاركة رقمك القومي أو رقم التسجيل الضريبي.'
              : 'Responses are advisory based on official sources and do not constitute a binding tax ruling.'}
          </p>
        </div>
      </div>

      {/* نافذة المحادثة الذكية */}
      <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[620px]">
        {/* رأس نافذة المحادثة */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0A2540] text-[#C5A059] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-[#0A2540]">
                {isRtl ? 'المساعد الضريبي الذكي' : 'Smart Tax Assistant'}
              </h2>
              <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                <span>
                  {geminiApiKey
                    ? isRtl
                      ? 'متصل بقاعدة المعرفة + Gemini API'
                      : 'Connected: Knowledge Base + Gemini API'
                    : isRtl
                    ? 'متصل بقاعدة المعرفة الضريبية الرسمية الموثقة'
                    : 'Connected: Verified Tax Knowledge Base'}
                </span>
              </p>
            </div>
          </div>

          <button
            onClick={handleEscalateConversation}
            className="text-xs bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition"
          >
            <Headphones className="w-4 h-4" />
            <span>{isRtl ? 'إحالة لموظف مختص' : 'Escalate to Staff'}</span>
          </button>
        </div>

        {/* سجل الرسائل */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-[#0A2540] text-white rounded-tr-none'
                    : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-tl-none'
                }`}
              >
                {msg.textAr}

                {/* بيانات المرجع وتاريخ السريان لإجابات المساعد */}
                {msg.role === 'assistant' && msg.reference && (
                  <div className="mt-3 pt-3 border-t border-slate-200 text-[11px] text-slate-600 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#1E6091]">
                        📚 {isRtl ? 'المرجع الرسمي:' : 'Reference:'} {msg.reference}
                      </span>
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-semibold">
                        ⏱ {msg.validUntil}
                      </span>
                    </div>
                    <div className="text-slate-500 italic">
                      {isRtl
                        ? '* إجابة استرشادية للتوعية ولا تُعد رأياً ملزماً أو فتوى ضريبية.'
                        : '* Advisory response only; does not constitute a binding tax ruling.'}
                    </div>

                    {/* زر نسخ الرد الرسمي في وضع موظفي المصلحة */}
                    {portalMode === 'internal' && (
                      <button
                        onClick={() => handleCopyText(msg.id, msg.textAr)}
                        className="mt-2 inline-flex items-center gap-1 bg-[#0A2540] text-white px-2.5 py-1 rounded-lg text-[11px] font-bold hover:bg-slate-800"
                      >
                        {copiedId === msg.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === msg.id ? 'تم النسخ!' : 'نسخ الرد الرسمي للمستثمر'}</span>
                      </button>
                    )}
                  </div>
                )}

                {/* اقتراح 3 أسئلة متابعة بعد كل إجابة */}
                {msg.role === 'assistant' && msg.suggestions && (
                  <div className="mt-3 pt-2 border-t border-slate-200/70">
                    <span className="text-[11px] font-bold text-slate-500 block mb-1.5">
                      {isRtl ? 'أسئلة متابعة مقترحة:' : 'Suggested Follow-up Questions:'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestions.map((sug, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(sug)}
                          className="text-[11px] bg-white hover:bg-sky-50 text-[#0A2540] border border-slate-300 px-2.5 py-1 rounded-full transition"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="text-xs text-slate-500 flex items-center gap-2 px-2">
              <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" />
              <span>{isRtl ? 'جارٍ البحث في المصادر الضريبية المعتمدة...' : 'Searching official tax sources...'}</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* شريط إدخال السؤال */}
        <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
          {attachedFileName && (
            <div className="mb-2 inline-flex items-center gap-2 bg-sky-100 text-sky-900 text-xs px-3 py-1 rounded-lg">
              <FileText className="w-3.5 h-3.5" />
              <span>{attachedFileName}</span>
              <button onClick={() => setAttachedFileName('')}>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <label className="p-2.5 rounded-xl bg-white border border-slate-300 text-slate-600 hover:text-[#0A2540] cursor-pointer" title="إرفاق مستند نصي">
              <Paperclip className="w-4 h-4" />
              <input
                type="file"
                className="hidden"
                accept=".txt,.pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files?.[0]) setAttachedFileName(e.target.files[0].name);
                }}
              />
            </label>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isRtl
                  ? 'اكتب سؤالك الضريبي هنا (مثال: ما شروط النظام الضريبي المبسط؟)...'
                  : 'Type your tax question here...'
              }
              className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#0A2540]"
            />

            <button
              type="submit"
              className="bg-[#0A2540] hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-1.5 transition shadow"
            >
              <span>{isRtl ? 'إرسال' : 'Send'}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. مكتبة التيسيرات الضريبية (FacilitationsLibraryPage)
// ============================================================================
function FacilitationsLibraryPage({ isRtl, facilitations, savedIds, onToggleSave, portalMode }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(facilitations[0]?.id || null);

  const categories = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All' },
    { id: 'sme', labelAr: 'المشروعات الصغيرة والمتوسطة', labelEn: 'SMEs' },
    { id: 'corporates', labelAr: 'الشركات والمستثمرين', labelEn: 'Corporates' },
    { id: 'individuals', labelAr: 'الأفراد والمهن الحرة', labelEn: 'Individuals' },
    { id: 'registration', labelAr: 'التسجيل والإقرارات', labelEn: 'Registration' },
    { id: 'disputes', labelAr: 'التسويات والمنازعات', labelEn: 'Disputes' }
  ];

  const filtered =
    selectedCategory === 'all'
      ? facilitations
      : facilitations.filter((f) => f.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="font-extrabold text-xl text-[#0A2540] mb-2">
          {isRtl ? 'مكتبة التيسيرات والحوافز الضريبية' : 'Tax Facilitations & Incentives Library'}
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          {isRtl
            ? 'تصفح حزمة التيسيرات الضريبية مصنفة حسب فئة الممول مع بيان الشروط والمستندات وخطوات التقديم والسند القانوني.'
            : 'Browse tax facilitations categorized by taxpayer segment with eligibility conditions, documents, and legal references.'}
        </p>

        {/* أزرار التصنيف */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                selectedCategory === cat.id
                  ? 'bg-[#0A2540] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isRtl ? cat.labelAr : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* قائمة التيسيرات */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const isSaved = savedIds.includes(item.id);
          const isOpen = expandedId === item.id;

          return (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                      {isRtl ? item.categoryLabelAr : item.categoryLabelEn}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        item.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.status === 'confirmed'
                        ? isRtl
                          ? '✓ مؤكد ومفعّل'
                          : '✓ Confirmed Active'
                        : isRtl
                        ? '⚠ يتطلب مراجعة مختص'
                        : '⚠ Specialist Review Needed'}
                    </span>
                    <span className="text-xs text-slate-500">
                      {isRtl ? `تاريخ التحديث: ${item.lastUpdated}` : `Updated: ${item.lastUpdated}`}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base md:text-lg text-[#0A2540]">
                    {isRtl ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isRtl ? item.summaryAr : item.summaryEn}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleSave(item.id)}
                    className={`p-2.5 rounded-xl border transition ${
                      isSaved
                        ? 'bg-amber-50 border-amber-300 text-amber-700'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-[#0A2540]'
                    }`}
                    title={isRtl ? 'حفظ في لوحة التحكم' : 'Save to Dashboard'}
                  >
                    {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                  </button>

                  <button
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    className="flex items-center gap-1 bg-[#0A2540] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800"
                  >
                    <span>{isOpen ? (isRtl ? 'إخفاء التفاصيل' : 'Hide Details') : isRtl ? 'الشروط والمستندات' : 'Details'}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-5 pb-5 pt-3 border-t border-slate-100 bg-slate-50/70 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-[#0A2540] mb-2">{isRtl ? 'شروط الاستفادة:' : 'Conditions:'}</h4>
                    <ul className="space-y-1.5 list-disc list-inside text-slate-700">
                      {item.conditionsAr.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-[#0A2540] mb-2">{isRtl ? 'المستندات المطلوبة:' : 'Required Documents:'}</h4>
                    <ul className="space-y-1.5 list-disc list-inside text-slate-700">
                      {item.documentsAr.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-[#0A2540] mb-2">{isRtl ? 'خطوات التقديم:' : 'Application Steps:'}</h4>
                    <ol className="space-y-1.5 list-decimal list-inside text-slate-700">
                      {item.stepsAr.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-2 bg-sky-50 p-3 rounded-xl border border-sky-200">
                    <span className="font-bold text-sky-950">
                      📚 {isRtl ? 'السند القانوني الرسمي:' : 'Official Reference:'} {item.referenceAr}
                    </span>
                    <a
                      href={item.referenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E6091] font-bold hover:underline"
                    >
                      <span>{isRtl ? 'زيارة البوابة الرسمية' : 'Visit Official Portal'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 6. دليل الإجراءات الضريبية (ProceduresGuidePage)
// ============================================================================
function ProceduresGuidePage({ isRtl, setActiveTab }) {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="font-extrabold text-xl text-[#0A2540] mb-2">
          {isRtl ? 'دليل الإجراءات الضريبية خطوة بخطوة' : 'Step-by-Step Tax Procedures Guide'}
        </h2>
        <p className="text-sm text-slate-600">
          {isRtl
            ? 'أدلة تنفيذية مبسطة للتعامل مع المنظومة الضريبية الإلكترونية لمصلحة الضرائب المصرية.'
            : 'Simplified operational guides for interacting with the Egyptian Tax Authority e-portal.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROCEDURE_GUIDES.map((guide) => (
          <div key={guide.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>{guide.duration}</span>
              </span>
              <h3 className="font-extrabold text-base text-[#0A2540] mb-4">{guide.title}</h3>
              <ol className="space-y-3">
                {guide.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#0A2540] text-white font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <button
              onClick={() => setActiveTab('assistant')}
              className="mt-6 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-[#0A2540] text-[#0A2540] hover:text-white font-bold text-xs transition"
            >
              {isRtl ? 'استفسر عن هذه الخطوات عبر المساعد الذكي' : 'Ask AI Assistant About These Steps'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 7. اختبار الأهلية للاستفادة من التيسيرات (EligibilityQuizPage)
// ============================================================================
function EligibilityQuizPage({ isRtl, facilitations, setActiveTab }) {
  const [answers, setAnswers] = useState({
    entityType: 'sme',
    activity: 'commercial',
    registered: 'yes',
    hasDispute: 'no',
    goal: 'simplify'
  });
  const [submitted, setSubmitted] = useState(false);

  const recommended = useMemo(() => {
    const list = [];
    if (answers.entityType === 'sme') {
      const f = facilitations.find((x) => x.id === 'fac-152');
      if (f) list.push(f);
    }
    if (answers.hasDispute === 'yes') {
      const f = facilitations.find((x) => x.id === 'fac-dispute');
      if (f) list.push(f);
    }
    if (answers.entityType === 'corporate') {
      const f = facilitations.find((x) => x.id === 'fac-invest');
      if (f) list.push(f);
    }
    if (answers.entityType === 'individual') {
      const f = facilitations.find((x) => x.id === 'fac-individuals');
      if (f) list.push(f);
    }
    const eInv = facilitations.find((x) => x.id === 'fac-einvoice');
    if (eInv) list.push(eInv);
    return list;
  }, [answers, facilitations]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="font-extrabold text-xl text-[#0A2540] mb-2">
          {isRtl ? 'اختبار الأهلية للاستفادة من التيسيرات الضريبية' : 'Tax Facilitation Eligibility Assessment'}
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          {isRtl
            ? 'أجب عن الأسئلة الخمسة التالية لتحديد التيسيرات والإجراءات الاسترشادية المناسبة لحالتك (بدون إدخال أي بيانات شخصية).'
            : 'Answer 5 simple questions to identify recommended facilitations for your profile (no personal data required).'}
        </p>

        <div className="space-y-4 text-sm">
          <div>
            <label className="font-bold text-[#0A2540] block mb-1.5">1. نوع الكيان أو المنشأة:</label>
            <select
              value={answers.entityType}
              onChange={(e) => setAnswers({ ...answers, entityType: e.target.value })}
              className="w-full border border-slate-300 rounded-xl p-2.5 bg-slate-50"
            >
              <option value="sme">مشروع متوسط أو صغير أو متناهي الصغر</option>
              <option value="individual">فرد / صاحب مهنة حرة / تجارة إلكترونية</option>
              <option value="corporate">شركة أموال أو مشروع استثماري كبير</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-[#0A2540] block mb-1.5">2. طبيعة النشاط الرئيسي:</label>
            <select
              value={answers.activity}
              onChange={(e) => setAnswers({ ...answers, activity: e.target.value })}
              className="w-full border border-slate-300 rounded-xl p-2.5 bg-slate-50"
            >
              <option value="commercial">تجاري أو خدمي</option>
              <option value="industrial">صناعي أو إنتاجي</option>
              <option value="professional">مهني أو استشاري</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-[#0A2540] block mb-1.5">3. حالة التسجيل الضريبي الحالية:</label>
            <select
              value={answers.registered}
              onChange={(e) => setAnswers({ ...answers, registered: e.target.value })}
              className="w-full border border-slate-300 rounded-xl p-2.5 bg-slate-50"
            >
              <option value="yes">مسجل ولدي بطاقة ضريبية سارية</option>
              <option value="no">منشأة جديدة / قيد التأسيس والتسجيل</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-[#0A2540] block mb-1.5">4. هل لديك ملفات أو منازعات ضريبية قائمة؟</label>
            <select
              value={answers.hasDispute}
              onChange={(e) => setAnswers({ ...answers, hasDispute: e.target.value })}
              className="w-full border border-slate-300 rounded-xl p-2.5 bg-slate-50"
            >
              <option value="no">لا يوجد نزاع ضريبي قائم</option>
              <option value="yes">نعم، يوجد نزاع منظور أمام لجنة طعن أو محكمة</option>
            </select>
          </div>

          <button
            onClick={() => setSubmitted(true)}
            className="w-full py-3 bg-[#0A2540] hover:bg-slate-800 text-white font-bold rounded-xl transition shadow"
          >
            {isRtl ? 'عرض التيسيرات المقترحة لحالتي' : 'Show Recommended Facilitations'}
          </button>
        </div>
      </div>

      {submitted && (
        <div className="bg-white p-6 rounded-2xl border-2 border-[#C5A059] shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg text-[#0A2540]">
              {isRtl ? 'النتيجة الاسترشادية المقترحة:' : 'Recommended Advisory Results:'}
            </h3>
            <span className="text-xs bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full">
              {isRtl ? 'نتيجة استرشادية وليست قراراً رسمياً' : 'Advisory Result Only'}
            </span>
          </div>

          <div className="space-y-3">
            {recommended.map((item) => (
              <div key={item.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-sm text-[#0A2540] mb-1">{item.titleAr}</h4>
                <p className="text-xs text-slate-600 mb-2">{item.summaryAr}</p>
                <div className="text-[11px] font-bold text-[#1E6091]">المرجع: {item.referenceAr}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTab('assistant')}
            className="text-xs font-bold text-[#0A2540] underline"
          >
            {isRtl ? 'ناقش هذه النتائج مع المساعد الذكي ←' : 'Discuss results with AI Assistant →'}
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. صفحة القوانين والمصادر الرسمية (LawsAndSourcesPage)
// ============================================================================
function LawsAndSourcesPage({ isRtl }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
      <div>
        <h2 className="font-extrabold text-xl text-[#0A2540] mb-1">
          {isRtl ? 'القوانين والتشريعات والمصادر الرسمية المعتمدة' : 'Official Tax Laws & Regulatory Sources'}
        </h2>
        <p className="text-sm text-slate-600">
          {isRtl
            ? 'يعتمد المساعد الذكي حصرياً على النصوص والقرارات الصادرة عن الجهات الرسمية التالية:'
            : 'The Smart Assistant relies exclusively on texts issued by the following official authorities:'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {OFFICIAL_LAWS.map((law, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#C5A059] bg-[#0A2540] px-2.5 py-0.5 rounded">
                {law.code}
              </span>
              <h3 className="font-bold text-sm text-[#0A2540] mt-2">{law.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{law.authority}</p>
            </div>
            <a
              href={law.url}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white border border-slate-300 text-[#1E6091] hover:bg-sky-50 shrink-0"
              title="فتح الموقع الرسمي"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 9. صفحة الأسئلة الشائعة (FaqPage)
// ============================================================================
function FaqPage({ isRtl, faqs }) {
  const [search, setSearch] = useState('');
  const filtered = faqs.filter(
    (f) => f.qAr.includes(search) || f.aAr.includes(search)
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="font-extrabold text-xl text-[#0A2540] mb-3">
          {isRtl ? 'الأسئلة الشائعة حول التيسيرات الضريبية' : 'Frequently Asked Questions'}
        </h2>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute top-3.5 right-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isRtl ? 'ابحث داخل الأسئلة الشائعة...' : 'Search FAQs...'}
            className="w-full border border-slate-300 rounded-xl pr-10 pl-4 py-2.5 text-sm outline-none focus:border-[#0A2540]"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="font-bold text-base text-[#0A2540]">{item.qAr}</h3>
              <span className="text-[11px] bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
                {item.category}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed mb-2">{item.aAr}</p>
            <div className="text-[11px] text-[#1E6091] font-semibold">المرجع: {item.ref}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 10. لوحة التحكم (الممول + الإدارة لتحديث القرارات والتيسيرات فوراً)
// ============================================================================
function DashboardPage({
  isRtl,
  currentUser,
  facilitations,
  setFacilitations,
  faqs,
  setFaqs,
  savedIds,
  onToggleSave,
  frequentQueries,
  escalatedTickets,
  setEscalatedTickets,
  onOpenAuth
}) {
  const [adminTab, setAdminTab] = useState('user_saved'); // 'user_saved' | 'admin_manage' | 'analytics'
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newRef, setNewRef] = useState('');
  const [newCat, setNewCat] = useState('sme');

  const savedItems = facilitations.filter((f) => savedIds.includes(f.id));

  const handleAddFacilitation = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newRef.trim()) return;

    const newItem = {
      id: `fac-${Date.now()}`,
      category: newCat,
      categoryLabelAr:
        newCat === 'sme'
          ? 'المشروعات الصغيرة والمتوسطة'
          : newCat === 'corporates'
          ? 'الشركات والمستثمرين'
          : 'التسجيل والإقرارات الضريبية',
      categoryLabelEn: 'Updated Regulation',
      status: 'confirmed',
      validUntil: 'محدث ومفعّل',
      titleAr: newTitle.trim(),
      titleEn: newTitle.trim(),
      summaryAr: newSummary.trim(),
      summaryEn: newSummary.trim(),
      conditionsAr: ['الالتزام بالضوابط الواردة في القرار الوزاري المرفق.'],
      documentsAr: ['البطاقة الضريبية السارية', 'المستندات المؤيدة للنشاط'],
      stepsAr: ['التقديم عبر البوابة الإلكترونية لمصلحة الضرائب المصرية'],
      referenceAr: newRef.trim(),
      referenceUrl: 'https://www.eta.gov.eg',
      lastUpdated: new Date().toISOString().slice(0, 10)
    };

    setFacilitations((prev) => [newItem, ...prev]);
    setNewTitle('');
    setNewSummary('');
    setNewRef('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-extrabold text-xl text-[#0A2540]">
            {isRtl ? 'لوحة التحكم وإدارة المحتوى الضريبي' : 'User & Admin Knowledge Dashboard'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {currentUser
              ? `${isRtl ? 'مرحباً' : 'Welcome'}, ${currentUser.name} (${currentUser.role || 'ممول / مستثمر'})`
              : isRtl
              ? 'يمكنك حفظ التيسيرات المهمة أو تحديث قاعدة المعرفة الضريبية فوراً دون إعادة بناء المنصة.'
              : 'Save facilitations or update the tax knowledge base dynamically without rebuilding.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setAdminTab('user_saved')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              adminTab === 'user_saved' ? 'bg-[#0A2540] text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {isRtl ? `ملفاتي المحفوظة (${savedItems.length})` : `Saved Items (${savedItems.length})`}
          </button>
          <button
            onClick={() => setAdminTab('admin_manage')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              adminTab === 'admin_manage' ? 'bg-[#0A2540] text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {isRtl ? 'إدارة التيسيرات والقرارات' : 'Manage Facilitations'}
          </button>
          <button
            onClick={() => setAdminTab('analytics')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              adminTab === 'analytics' ? 'bg-[#0A2540] text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {isRtl ? `الإحصائيات والتذاكر (${escalatedTickets.length})` : `Analytics & Tickets (${escalatedTickets.length})`}
          </button>
        </div>
      </div>

      {/* تبويب 1: العناصر المحفوظة للمستخدم */}
      {adminTab === 'user_saved' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          {!currentUser && (
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-between gap-4 text-xs">
              <span>
                {isRtl
                  ? 'سجّل الدخول لحفظ تفضيلاتك وجلساتك بشكل منظم على جهازك.'
                  : 'Sign in to organize your saved facilitations.'}
              </span>
              <button
                onClick={onOpenAuth}
                className="bg-[#0A2540] text-white px-4 py-2 rounded-lg font-bold shrink-0"
              >
                {isRtl ? 'تسجيل الدخول' : 'Sign In'}
              </button>
            </div>
          )}

          {savedItems.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-8">
              {isRtl ? 'لم تقم بحفظ أي تيسيرات ضريبية بعد.' : 'No saved facilitations yet.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedItems.map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-sm text-[#0A2540]">{item.titleAr}</h4>
                    <p className="text-xs text-slate-600 mt-1">{item.summaryAr}</p>
                    <span className="text-[11px] text-[#1E6091] font-semibold block mt-2">{item.referenceAr}</span>
                  </div>
                  <button
                    onClick={() => onToggleSave(item.id)}
                    className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg h-fit"
                    title="إزالة من المحفوظات"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* تبويب 2: إضافة وتحديث التيسيرات والقرارات فوراً */}
      {adminTab === 'admin_manage' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleAddFacilitation} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-[#0A2540] flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-[#C5A059]" />
              <span>{isRtl ? 'إضافة قرار أو تيسير ضريبي جديد' : 'Add New Tax Facilitation'}</span>
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">التصنيف:</label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs"
              >
                <option value="sme">المشروعات الصغيرة والمتوسطة</option>
                <option value="corporates">الشركات والمستثمرين</option>
                <option value="registration">التسجيل والإقرارات الضريبية</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">عنوان التيسير أو القرار:</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="مثال: قرار مد مهلة تقديم الإقرارات..."
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">الشرح المبسط:</label>
              <textarea
                rows={3}
                required
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="اكتب ملخص التيسير وشروطه..."
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">المرجع القانوني الرسمي (إلزامي):</label>
              <input
                type="text"
                required
                value={newRef}
                onChange={(e) => setNewRef(e.target.value)}
                placeholder="مثال: قرار وزير المالية رقم ... لسنة 2026"
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#0A2540] hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
            >
              {isRtl ? 'نشر في قاعدة المعرفة فوراً' : 'Publish to Knowledge Base'}
            </button>
          </form>

          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-bold text-base text-[#0A2540]">
              {isRtl ? `التيسيرات المدرجة حالياً (${facilitations.length})` : `Active Facilitations (${facilitations.length})`}
            </h3>
            {facilitations.map((f) => (
              <div key={f.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-sm text-[#0A2540]">{f.titleAr}</div>
                  <div className="text-[11px] text-slate-500">{f.referenceAr} • {f.lastUpdated}</div>
                </div>
                <button
                  onClick={() => setFacilitations((prev) => prev.filter((item) => item.id !== f.id))}
                  className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
                  title="حذف"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* تبويب 3: لوحة متابعة أكثر الأسئلة تكراراً والتذاكر المحالة للموظفين */}
      {adminTab === 'analytics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-bold text-base text-[#0A2540]">
              {isRtl ? 'أكثر الاستفسارات تكراراً من الممولين' : 'Most Frequent Taxpayer Queries'}
            </h3>
            {frequentQueries.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="font-semibold text-slate-800">{item.query}</span>
                <span className="bg-[#0A2540] text-[#C5A059] font-bold px-2.5 py-1 rounded-full">
                  {item.count} استفسار
                </span>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-bold text-base text-[#0A2540]">
              {isRtl ? 'التذاكر المحالة لموظفي خدمات المستثمرين' : 'Escalated Support Tickets'}
            </h3>
            {escalatedTickets.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                {isRtl ? 'لا توجد محادثات محالة حالياً.' : 'No escalated tickets yet.'}
              </p>
            ) : (
              escalatedTickets.map((t) => (
                <div key={t.id} className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-[#0A2540]">
                    <span>{t.id}</span>
                    <span className="text-[11px] text-amber-800">{t.date}</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{t.summary}</p>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-emerald-700 font-semibold">{t.status}</span>
                    <button
                      onClick={() => setEscalatedTickets((prev) => prev.filter((x) => x.id !== t.id))}
                      className="text-rose-600 hover:underline"
                    >
                      إغلاق التذكرة
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. صفحة اتصل بنا والدعم الفني (ContactPage)
// ============================================================================
function ContactPage({ isRtl }) {
  const [sent, setSent] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="font-extrabold text-xl text-[#0A2540]">
          {isRtl ? 'قنوات التواصل الرسمية والدعم الفني' : 'Official Support Channels'}
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          {isRtl
            ? 'للاستفسارات التفصيلية أو مراجعة الملفات الضريبية الخاصة، يرجى التواصل مباشرة عبر القنوات الرسمية المعتمدة لمصلحة الضرائب المصرية والإدارة العامة لخدمات المستثمرين:'
            : 'For file-specific inquiries, please reach out through the official channels of the Egyptian Tax Authority:'}
        </p>

        <div className="space-y-3 text-sm">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#0A2540]">الخط الساخن لمركز الاتصالات المتكامل لمصلحة الضرائب</div>
            <div className="text-lg font-extrabold text-[#1E6091] mt-1">16395</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#0A2540]">البوابة الإلكترونية الرسمية لمصلحة الضرائب المصرية</div>
            <a href="https://www.eta.gov.eg" target="_blank" rel="noreferrer" className="text-xs text-[#1E6091] font-bold hover:underline">
              https://www.eta.gov.eg
            </a>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#0A2540]">الإدارة العامة لخدمات المستثمرين</div>
            <p className="text-xs text-slate-600 mt-1">
              دعم المستثمرين والشركات وتيسير إجراءات الاستفادة من الحوافز والتيسيرات الضريبية.
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4"
      >
        <h3 className="font-extrabold text-lg text-[#0A2540]">
          {isRtl ? 'إرسال استفسار عام أو مقترح تطوير' : 'Send General Inquiry'}
        </h3>

        {sent ? (
          <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm space-y-2">
            <div className="font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>تم تسجيل رسالتك بنجاح!</span>
            </div>
            <p className="text-xs">شكراً لتواصلك مع منصة مساعد التيسيرات الضريبية.</p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="text-xs font-bold underline"
            >
              إرسال رسالة أخرى
            </button>
          </div>
        ) : (
          <>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">الاسم الكامل:</label>
              <input type="text" required className="w-full border border-slate-300 rounded-xl p-2.5 text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">البريد الإلكتروني للتواصل:</label>
              <input type="email" required className="w-full border border-slate-300 rounded-xl p-2.5 text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">موضوع الاستفسار (يرجى عدم كتابة الرقم القومي):</label>
              <textarea rows={4} required className="w-full border border-slate-300 rounded-xl p-2.5 text-sm" />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-[#0A2540] hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition"
            >
              {isRtl ? 'إرسال الاستفسار' : 'Submit Inquiry'}
            </button>
          </>
        )}
      </form>
    </div>
  );
}

// ============================================================================
// 12. نافذة تسجيل الدخول وإنشاء الحساب (AuthModal)
// ============================================================================
function AuthModal({ isRtl, mode, setMode, onClose, onSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('ممول / صاحب منشأة');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // عدم تخزين كلمة المرور كنص عادي مطلقاً
    onSuccess({
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
      role
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-lg text-[#0A2540]">
            {mode === 'login'
              ? isRtl
                ? 'تسجيل الدخول إلى المنصة'
                : 'Sign In'
              : isRtl
              ? 'إنشاء حساب جديد'
              : 'Create Account'}
          </h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          {mode === 'register' && (
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">الاسم:</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5"
              />
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">البريد الإلكتروني:</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-2.5"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">الصفة:</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 bg-slate-50"
              >
                <option value="ممول / صاحب منشأة">ممول / صاحب منشأة</option>
                <option value="مستثمر">مستثمر</option>
                <option value="محاسب قانوني">محاسب قانوني</option>
                <option value="موظف خدمات المستثمرين">موظف خدمات المستثمرين</option>
              </select>
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">كلمة المرور:</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-2.5"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#0A2540] hover:bg-slate-800 text-white font-bold rounded-xl transition"
          >
            {mode === 'login' ? (isRtl ? 'دخول' : 'Login') : isRtl ? 'تسجيل الحساب' : 'Register'}
          </button>
        </form>

        <div className="mt-4 text-center text-xs text-slate-600">
          {mode === 'login' ? (
            <button onClick={() => setMode('register')} className="text-[#1E6091] font-bold hover:underline">
              {isRtl ? 'ليس لديك حساب؟ أنشئ حساباً جديداً' : "Don't have an account? Register"}
            </button>
          ) : (
            <button onClick={() => setMode('login')} className="text-[#1E6091] font-bold hover:underline">
              {isRtl ? 'لديك حساب بالفعل؟ تسجيل الدخول' : 'Already have an account? Login'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
