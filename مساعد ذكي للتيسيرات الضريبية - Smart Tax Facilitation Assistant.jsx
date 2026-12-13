import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  MessageSquare, BookOpen, Compass, CheckCircle2, HelpCircle,
  LayoutDashboard, PhoneCall, ShieldCheck, Globe, Users, Briefcase,
  Send, Mic, MicOff, Paperclip, Sparkles, AlertTriangle, FileText,
  ChevronRight, ChevronLeft, Search, Plus, Trash2, Edit3, Copy,
  Check, ExternalLink, Info, Scale, Building2, Landmark, ArrowRight,
  ArrowLeft, BarChart3, Clock, UserCheck, ShieldAlert, X, Upload,
  SlidersHorizontal, Award, Layers, RefreshCw, Eye
} from 'lucide-react';

// ============================================================================
// 1. قاعدة المعرفة الضريبية المصرية الأولية (مستندة إلى التشريعات الرسمية)
// ============================================================================
const INITIAL_FACILITATIONS = [
  {
    id: 'fac-1',
    category: 'sme',
    status: 'active',
    titleAr: 'النظام الضريبي المبسط للمشروعات المتوسطة والصغيرة ومتناهية الصغر',
    titleEn: 'Simplified Tax Regime for MSMEs (Law No. 152 of 2020)',
    summaryAr: 'نظام ضريبي مبسط يعتمد على تحديد الضريبة المستحقة سنوياً بشكل قطعي أو نسبي مبسط بناءً على حجم الأعمال السنوي دون الحاجة لإمساك دفاتر وحسابات معقدة.',
    summaryEn: 'A simplified tax regime determining annual tax on a lump-sum or simplified proportional basis according to annual turnover without complex bookkeeping.',
    conditionsAr: [
      'ألا يتجاوز حجم الأعمال السنوي للمشروع الحد المقرر قانوناً للمشروعات المتوسطة والصغيرة.',
      'التسجيل في جهاز تنمية المشروعات المتوسطة والصغيرة ومتناهية الصغر والحصول على شهادة التصنيف.',
      'تقديم طلب الخضوع للمعاملة الضريبية المبسطة عبر البوابة الإلكترونية لمصلحة الضرائب.'
    ],
    conditionsEn: [
      'Annual turnover must not exceed the statutory threshold for MSMEs.',
      'Registration with the Micro, Small & Medium Enterprises Development Agency (MSMEDA) to obtain a classification certificate.',
      'Submitting a request for simplified tax treatment via the Egyptian Tax Authority (ETA) portal.'
    ],
    documentsAr: [
      'شهادة تصنيف المشروع الصادرة من جهاز تنمية المشروعات (MSMEDA).',
      'البطاقة الضريبية السارية ومستخرج السجل التجاري.',
      'نموذج طلب الاستفادة من المعاملة الضريبية المبسطة.'
    ],
    documentsEn: [
      'Project classification certificate issued by MSMEDA.',
      'Valid Tax Card and Commercial Register extract.',
      'Application form for simplified tax treatment.'
    ],
    stepsAr: [
      'استخراج شهادة التصنيف من جهاز تنمية المشروعات.',
      'الدخول إلى البوابة الإلكترونية لمصلحة الضرائب المصرية.',
      'اختيار خدمة طلب الخضوع لأحكام قانون 152 لسنة 2020 وإرفاق شهادة التصنيف.',
      'تقديم الإقرار الضريبي السنوي المبسط في المواعيد القانونية.'
    ],
    stepsEn: [
      'Obtain the classification certificate from MSMEDA.',
      'Log in to the Egyptian Tax Authority (ETA) electronic portal.',
      'Select the application for Law 152/2020 tax regime and attach the certificate.',
      'Submit the simplified annual tax return within statutory deadlines.'
    ],
    referenceAr: 'قانون تنمية المشروعات المتوسطة والصغيرة ومتناهية الصغر رقم 152 لسنة 2020 وحزمة التيسيرات الضريبية الصادرة عن وزارة المالية',
    referenceEn: 'MSME Development Law No. 152 of 2020 & Ministry of Finance Tax Facilitation Package',
    effectiveDate: 'ساري وفقاً لأحكام القانون وتعديلاته - آخر تحديث للبيانات: 2025',
    deadlineNoteAr: 'يُراعى تقديم الإقرار السنوي في المواعيد القانونية المقررة لكل نشاط تجاري أو مهني.',
    deadlineNoteEn: 'Annual tax returns must be submitted within the statutory deadlines specified for each activity.'
  },
  {
    id: 'fac-2',
    category: 'disputes',
    status: 'conditional',
    titleAr: 'آليات تسوية المنازعات الضريبية وإنهاء الملفات المتراكمة',
    titleEn: 'Tax Dispute Settlement Mechanisms & Legacy File Resolution',
    summaryAr: 'تيسيرات تتيح للممولين إنهاء المنازعات الضريبية المنظورة أمام لجان الطعن أو المحاكم وفق آليات مبسطة لتسوية المستحقات الضريبية وتخفيف الأعباء الإدارية.',
    summaryEn: 'Facilitations enabling taxpayers to settle tax disputes pending before appeal committees or courts through streamlined settlement mechanisms.',
    conditionsAr: [
      'وجود نزاع ضريبي قائم أو ملف ضريبي غير منتهٍ عن فترات ضريبية سابقة مشمولة بالقانون.',
      'تقديم طلب إنهاء النزاع خلال المدة الزمنية المحددة في القانون المنظم للتسوية.',
      'سداد مستحقات الضريبة المتفق عليها وفق الضوابط المقررة.'
    ],
    conditionsEn: [
      'Existence of an active tax dispute or pending tax file for prior tax periods covered by the law.',
      'Submitting the dispute settlement request within the statutory window.',
      'Payment of agreed tax dues according to prescribed regulations.'
    ],
    documentsAr: [
      'طلب إنهاء النزاع الضريبي المقدم للمأمورية المختصة أو لجنة إنهاء المنازعات.',
      'بيان بالموقف الضريبي والفترات محل النزاع.',
      'ما يفيد سداد أصل الضريبة أو الالتزام بجدول السداد المعتمد.'
    ],
    documentsEn: [
      'Tax dispute settlement application submitted to the competent tax office or dispute resolution committee.',
      'Statement of tax status and disputed periods.',
      'Proof of principal tax payment or adherence to the approved payment schedule.'
    ],
    stepsAr: [
      'مراجعة الموقف الضريبي وتحديد الفترات محل النزاع.',
      'تقديم طلب تسوية النزاع إلكترونياً أو لدى المأمورية المختصة.',
      'حضور جلسة التسوية والموافقة على التوصية الصادرة.',
      'سداد المستحقات والحصول على مخالصة بإنهاء النزاع.'
    ],
    stepsEn: [
      'Review tax status and identify disputed periods.',
      'Submit the dispute settlement request electronically or at the competent tax office.',
      'Attend the settlement session and approve the issued recommendation.',
      'Settle dues and obtain a dispute closure clearance.'
    ],
    referenceAr: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020 وقوانين تجديد العمل بإنهاء المنازعات الضريبية الصادرة عن وزارة المالية',
    referenceEn: 'Unified Tax Procedures Law No. 206 of 2020 & Ministry of Finance Tax Dispute Resolution Laws',
    effectiveDate: 'ساري خلال الفترات المحددة بقوانين إنهاء المنازعات السارية',
    deadlineNoteAr: 'تنبيه هام: تخضع طلبات إنهاء المنازعات لمواعيد تقديم محددة بالقانون؛ يرجى التحقق من سريان المهلة وقت التقديم.',
    deadlineNoteEn: 'Important Notice: Dispute settlement applications are subject to statutory submission deadlines; verify active deadlines at submission.'
  },
  {
    id: 'fac-3',
    category: 'startups',
    status: 'active',
    titleAr: 'تيسيرات المنشآت الجديدة وبدء النشاط الاقتصادي والتسجيل المبسط',
    titleEn: 'New Enterprises & Business Startup Tax Facilitations',
    summaryAr: 'حزمة تيسيرات تستهدف تشجيع الاقتصاد غير الرسمي على الاندماج في المنظومة الرسمية وتبسيط إجراءات فتح الملف الضريبي للمنشآت الجديدة دون محاسبة بأثر رجعي.',
    summaryEn: 'Facilitations encouraging informal businesses to integrate into the formal economy and simplifying tax file opening for new enterprises without retroactive assessment.',
    conditionsAr: [
      'التقدم طواعية للتسجيل الضريبي وفتح ملف ضريبي للمنشأة الجديدة أو غير المسجلة.',
      'توافر مستندات إثبات مقر مزاولة النشاط والكيان القانوني.',
      'الالتزام بإصدار الفواتير أو الإيصالات الإلكترونية وفق مراحل الإلزام.'
    ],
    conditionsEn: [
      'Voluntarily applying for tax registration and opening a tax file for a new or unregistered enterprise.',
      'Availability of proof of business premises and legal entity documents.',
      'Commitment to issuing e-invoices or e-receipts according to mandatory phases.'
    ],
    documentsAr: [
      'عقد تأسيس الشركة أو السجل التجاري (للمنشآت الفردية والشركات).',
      'عقد إيجار موثق أو سند ملكية لمقر النشاط.',
      'إيصال مرافق حديث لمقر مزاولة النشاط.'
    ],
    documentsEn: [
      'Company Articles of Association or Commercial Register.',
      'Notarized lease agreement or ownership deed for business premises.',
      'Recent utility bill for the business location.'
    ],
    stepsAr: [
      'حجز موعد إلكتروني أو التوجه لوحدة خدمة الممولين بالمأمورية المختصة.',
      'تقديم طلب التسجيل الضريبي واستيفاء نموذج بيانات الممول.',
      'استلام رقم التسجيل الضريبي الموحد وتفعيل الحساب على منظومة الإقرارات الإلكترونية.'
    ],
    stepsEn: [
      'Book an electronic appointment or visit the Taxpayer Service Unit at the competent tax office.',
      'Submit the tax registration application and complete the taxpayer data form.',
      'Receive the Unified Tax Registration Number and activate the e-filing portal account.'
    ],
    referenceAr: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020 وحزمة التيسيرات الضريبية لمصلحة الضرائب المصرية',
    referenceEn: 'Unified Tax Procedures Law No. 206 of 2020 & ETA Tax Facilitation Package',
    effectiveDate: 'ساري - مصلحة الضرائب المصرية',
    deadlineNoteAr: 'يجب التقدم للتسجيل الضريبي خلال 30 يوماً من تاريخ بدء مزاولة النشاط لتجنب غرامات التأخر في التسجيل.',
    deadlineNoteEn: 'Tax registration must be submitted within 30 days of commencing business activity to avoid late registration penalties.'
  },
  {
    id: 'fac-4',
    category: 'filing',
    status: 'active',
    titleAr: 'التكامل مع منظومة الفاتورة الإلكترونية والإيصال الإلكتروني وتيسيرات الانضمام',
    titleEn: 'E-Invoice & E-Receipt Integration and Onboarding Facilitations',
    summaryAr: 'توفير الدعم الفني المجاني، وورش التدريب، وأدوات التكامل الميسرة للممولين للانضمام إلى منظومة الفاتورة الإلكترونية والإيصال الإلكتروني وتسهيل رد الضريبة.',
    summaryEn: 'Free technical support, training workshops, and streamlined integration tools for taxpayers joining the E-Invoice and E-Receipt systems.',
    conditionsAr: [
      'امتلاك رقم تسجيل ضريبي نشط وحساب مفعل على بوابة مصلحة الضرائب.',
      'الحصول على الختم الإلكتروني (E-Seal) أو التوقيع الإلكتروني (E-Signature) المعتمد.',
      'توافق نظام تخطيط الموارد (ERP) أو استخدام البورتال المجاني للممولين ذوي الفواتير المحدودة.'
    ],
    conditionsEn: [
      'Active Tax Registration Number and activated ETA portal account.',
      'Obtaining an accredited E-Seal or E-Signature.',
      'ERP integration or using the free ETA portal for low-volume invoice issuers.'
    ],
    documentsAr: [
      'تفويض رسمي للمسؤول عن إدارة المنظومة الإلكترونية (Admin).',
      'شهادة الختم الإلكتروني الصادرة من إحدى الجهات المرخصة في مصر.',
      'بيانات الأكواد القياسية للسلع والخدمات (GS1 أو EGS).'
    ],
    documentsEn: [
      'Official authorization for the system administrator (Admin).',
      'E-Seal certificate issued by a licensed authority in Egypt.',
      'Standard item coding data (GS1 or EGS).'
    ],
    stepsAr: [
      'تجهيز الختم الإلكتروني وتكويد السلع والخدمات بنظام EGS أو GS1.',
      'التسجيل الذاتي على بيئة الاختبار ثم البيئة الفعلية لمنظومة الفاتورة الإلكترونية.',
      'الاستفادة من مراكز الدعم الفني المجانية التابعة لمصلحة الضرائب لإتمام الربط.'
    ],
    stepsEn: [
      'Acquire E-Seal and code goods/services using EGS or GS1.',
      'Self-register on the test environment and subsequently the production environment.',
      'Utilize ETA free technical support centers to complete integration.'
    ],
    referenceAr: 'قرارات وزير المالية ورئيس مصلحة الضرائب المصرية المنظمة لمنظومة الفاتورة الإلكترونية والإيصال الإلكتروني وقانون 206 لسنة 2020',
    referenceEn: 'Minister of Finance & ETA Commissioner Decrees on E-Invoicing/E-Receipt & Law No. 206 of 2020',
    effectiveDate: 'ساري لجميع الممولين وفق قرارات الإلزام الصادرة',
    deadlineNoteAr: 'يُشترط التعامل بالفواتير الإلكترونية لإثبات التكاليف والمصروفات واجبة الخصم ضريبياً وخصم ورد ضريبة القيمة المضافة.',
    deadlineNoteEn: 'Electronic invoices are mandatory for substantiating deductible costs/expenses and VAT deduction/refund.'
  },
  {
    id: 'fac-5',
    category: 'investors',
    status: 'active',
    titleAr: 'الحوافز والتيسيرات الضريبية للاستثمار والأنشطة الصناعية والتصديرية',
    titleEn: 'Tax Incentives & Facilitations for Investment, Industrial & Export Activities',
    summaryAr: 'حوافز ضريبية وإجرائية تشمل تسريع رد ضريبة القيمة المضافة للمصدرين، وتقسيط الضريبة الجمركية/القيمة المضافة على الآلات والمعدات الإنتاجية وفق ضوابط القانون.',
    summaryEn: 'Tax and procedural incentives including accelerated VAT refunds for exporters and tax deferrals/installments on productive machinery and equipment.',
    conditionsAr: [
      'مزاولة نشاط استثماري أو صناعي أو تصديري مستوفٍ لضوابط قانون الاستثمار أو قانون الضريبة على القيمة المضافة.',
      'تقديم شهادة الصادرات والمستندات المؤيدة لرد الضريبة خلال المدة القانونية.',
      'الالتزام الكامل بمنظومة الفاتورة الإلكترونية.'
    ],
    conditionsEn: [
      'Conducting investment, industrial, or export activities meeting Investment Law or VAT Law criteria.',
      'Submitting export certificates and supporting refund documents within statutory timeframes.',
      'Full compliance with the E-Invoicing system.'
    ],
    documentsAr: [
      'طلب رد الضريبة مرفقاً به بيان الفواتير الإلكترونية وشهادات الصادر الجمركية.',
      'تقرير محاسب قانوني معتمد بصحة بيانات رد الضريبة.',
      'موافقة الهيئة العامة للاستثمار (للمشروعات الخاضعة لقانون الاستثمار).'
    ],
    documentsEn: [
      'Tax refund application accompanied by e-invoice schedules and customs export certificates.',
      'Certified Public Accountant report verifying refund data.',
      'GAFI approval (for projects governed by the Investment Law).'
    ],
    stepsAr: [
      'تجهيز ملف رد الضريبة إلكترونياً مستوفياً لكافة الفواتير الإلكترونية.',
      'تقديم طلب رد الضريبة عبر المنظومة الضريبية الإلكترونية.',
      'متابعة الفحص المستندي واستلام قيمة الضريبة المستحقة الرد في المواعيد المحددة.'
    ],
    stepsEn: [
      'Prepare the electronic refund file complete with all e-invoices.',
      'Submit the refund application via the electronic tax system.',
      'Track documentary examination and receive the approved refund within statutory timelines.'
    ],
    referenceAr: 'قانون الضريبة على القيمة المضافة رقم 67 لسنة 2016 وتعديلاته، وقانون الاستثمار رقم 72 لسنة 2017، وحزمة التيسيرات الضريبية',
    referenceEn: 'VAT Law No. 67 of 2016 as amended, Investment Law No. 72 of 2017, & Tax Facilitation Package',
    effectiveDate: 'ساري وفقاً للتشريعات الضريبية والاستثمارية السارية',
    deadlineNoteAr: 'يُسقط الحق في المطالبة برد الضريبة بمضي 5 سنوات من تاريخ استحقاق الرد.',
    deadlineNoteEn: 'The right to claim a tax refund lapses 5 years from the date the refund becomes due.'
  },
  {
    id: 'fac-6',
    category: 'individuals',
    status: 'active',
    titleAr: 'تيسيرات الممولين من الأشخاص الطبيعيين (المهن الحرة والأنشطة الفردية)',
    titleEn: 'Individual Taxpayers & Freelancers Tax Facilitations',
    summaryAr: 'تبسيط إجراءات تقديم الإقرارات الضريبية السنوية للأشخاص الطبيعيين (أصحاب المهن الحرة والأنشطة التجارية الفردية) وتطوير منظومة السداد الإلكتروني.',
    summaryEn: 'Simplified annual tax return filing procedures for individuals (freelancers and sole proprietors) and streamlined electronic payment channels.',
    conditionsAr: [
      'امتلاك رقم تسجيل ضريبي للأشخاص الطبيعيين وحساب مفعل على منظومة الضرائب.',
      'تقديم الإقرار الضريبي السنوي خلال الفترة من 1 يناير حتى 31 مارس من كل عام.',
      'تطبيق منظومة الإيصال الإلكتروني أو الفاتورة الإلكترونية وفقاً لطبيعة التعامل (B2C أو B2B).'
    ],
    conditionsEn: [
      'Possessing an Individual Tax Registration Number and active tax portal account.',
      'Submitting the annual tax return between January 1 and March 31 each year.',
      'Complying with E-Receipt (B2C) or E-Invoice (B2B) as applicable.'
    ],
    documentsAr: [
      'بيان بالإيرادات المحققة خلال العام الضريبي.',
      'بيان بالمصروفات والتكاليف المؤيدة بمستندات وإيصالات/فواتير إلكترونية.',
      'بيان بالخصومات الضريبية (الضريبة المخصومة من المنبع إن وجدت).'
    ],
    documentsEn: [
      'Statement of revenues earned during the tax year.',
      'Statement of expenses supported by electronic receipts/invoices.',
      'Statement of withholding taxes deducted at source (if any).'
    ],
    stepsAr: [
      'تسجيل الدخول إلى بوابة مصلحة الضرائب المصرية للأشخاص الطبيعيين.',
      'اختيار نموذج الإقرار الضريبي المناسب (مؤيد بحسابات أو غير مؤيد بحسابات / مبسط).',
      'مراجعة البيانات وسداد الضريبة المستحقة إلكترونياً عبر وسائل الدفع المعتمدة.'
    ],
    stepsEn: [
      'Log in to the ETA portal for individuals.',
      'Select the appropriate tax return form (supported by accounts, unsupported, or simplified).',
      'Review data and pay due tax electronically via approved payment channels.'
    ],
    referenceAr: 'قانون الضريبة على الدخل رقم 91 لسنة 2005 وتعديلاته، وقانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020',
    referenceEn: 'Income Tax Law No. 91 of 2005 as amended & Unified Tax Procedures Law No. 206 of 2020',
    effectiveDate: 'ساري - مواعيد الإقرارات السنوية للأشخاص الطبيعيين',
    deadlineNoteAr: 'آخر موعد لتقديم الإقرار الضريبي السنوي للأشخاص الطبيعيين هو 31 مارس من كل عام ميلادي.',
    deadlineNoteEn: 'The deadline for individual annual tax returns is March 31 of each calendar year.'
  }
];

const INITIAL_FAQS = [
  {
    id: 'faq-1',
    category: 'general',
    qAr: 'ما المقصود بحزمة التيسيرات الضريبية التي أطلقتها وزارة المالية ومصلحة الضرائب المصرية؟',
    qEn: 'What is the Tax Facilitation Package launched by the Egyptian Ministry of Finance and ETA?',
    aAr: 'هي مجموعة متكاملة من الإصلاحات التشريعية والإجرائية تهدف إلى تبسيط المنظومة الضريبية، وتشجيع انضمام الاقتصاد غير الرسمي دون محاسبة بأثر رجعي، وتوسيع قاعدة المستفيدين من النظام الضريبي المبسط للمشروعات الصغيرة، وتسريع إنهاء المنازعات الضريبية ورد الضريبة.',
    aEn: 'It is an integrated set of legislative and procedural reforms aimed at simplifying the tax system, encouraging informal sector integration without retroactive assessment, expanding simplified tax regimes for small businesses, and accelerating dispute settlement and tax refunds.',
    refAr: 'وزارة المالية ومصلحة الضرائب المصرية - حزمة التيسيرات الضريبية'
  },
  {
    id: 'faq-2',
    category: 'sme',
    qAr: 'ما الفرق بين النظام الضريبي المبسط والنظام العام؟',
    qEn: 'What is the difference between the Simplified Tax Regime and the General Tax Regime?',
    aAr: 'النظام الضريبي المبسط (وفقاً لقانون 152 لسنة 2020 وتيسيرات المشروعات الصغيرة) يحسب الضريبة كنسبة مبسطة أو مبلغ قطعي بناءً على رقم الأعمال السنوي فقط دون اشتراط دفاتر محاسبية معقدة. أما النظام العام (قانون 91 لسنة 2005) فيحاسب الممول على صافي الربح الفعلي الناتج عن طرح التكاليف والمصروفات المؤيدة بمستندات من إجمالي الإيرادات.',
    aEn: 'The Simplified Tax Regime (Law 152/2020) calculates tax as a flat amount or simplified percentage based solely on annual turnover without complex accounting books. The General Regime (Law 91/2005) taxes net profit derived from deducting documented expenses from gross revenues.',
    refAr: 'قانون 152 لسنة 2020 وقانون الضريبة على الدخل رقم 91 لسنة 2005'
  },
  {
    id: 'faq-3',
    category: 'registration',
    qAr: 'هل يطلب المساعد الذكي الرقم القومي أو رقم التسجيل الضريبي الخاص بي؟',
    qEn: 'Does the Smart Assistant ask for my National ID or Tax Registration Number?',
    aAr: 'لا مطلقاً. التزاماً بقانون حماية البيانات الشخصية المصري رقم 151 لسنة 2020 وأحكام سرية البيانات الضريبية، لا يطلب المساعد الذكي ولا يعالج أي بيانات شخصية حساسة مثل الرقم القومي أو رقم التسجيل الضريبي أو كلمات المرور.',
    aEn: 'Never. In strict compliance with Egyptian Personal Data Protection Law No. 151 of 2020 and tax confidentiality rules, the assistant neither requests nor processes sensitive personal data such as National IDs, Tax Registration Numbers, or passwords.',
    refAr: 'قانون حماية البيانات الشخصية رقم 151 لسنة 2020 وقانون 206 لسنة 2020'
  },
  {
    id: 'faq-4',
    category: 'disputes',
    qAr: 'كيف يمكنني تسوية موقفي الضريبي وإنهاء النزاعات القائمة؟',
    qEn: 'How can I settle my tax position and resolve existing tax disputes?',
    aAr: 'يمكنك التقدم بطلب لتسوية النزاع الضريبي إلى المأمورية المختصة أو لجان إنهاء المنازعات خلال الفترات المحددة بالقانون الساري، حيث يتم دراسة الملف والاتفاق على التسوية العادلة وسداد أصل الضريبة المستحقة وفق الضوابط المقررة.',
    aEn: 'You can submit a dispute settlement request to the competent tax office or dispute resolution committees within the statutory window under active laws, where the file is reviewed to reach an agreed settlement.',
    refAr: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020 وقوانين إنهاء المنازعات'
  },
  {
    id: 'faq-5',
    category: 'filing',
    qAr: 'ما هي المواعيد القانونية لتقديم الإقرارات الضريبية السنوية؟',
    qEn: 'What are the statutory deadlines for submitting annual income tax returns?',
    aAr: 'بالنسبة للأشخاص الطبيعيين (الأفراد): من 1 يناير وحتى 31 مارس من كل عام. وبالنسبة للأشخاص الاعتبارية (الشركات): من 1 يناير وحتى 30 أبريل من كل عام، أو خلال 4 أشهر من تاريخ انتهاء السنة المالية للشركة.',
    aEn: 'For Natural Persons (Individuals): January 1 to March 31 each year. For Legal Entities (Companies): January 1 to April 30 each year, or within 4 months from the end of the company’s fiscal year.',
    refAr: 'المادة (31) من قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020'
  }
];

const PROCEDURES_GUIDE = [
  {
    id: 'proc-1',
    titleAr: 'التسجيل الضريبي وفتح ملف لأول مرة',
    titleEn: 'Tax Registration & Opening a New Tax File',
    durationAr: 'خلال 30 يوماً من بدء النشاط',
    durationEn: 'Within 30 days of business commencement',
    stepsAr: [
      'تجهيز مستندات الكيان القانوني (السجل التجاري أو عقد الشركة) وسند حيازة مقر النشاط.',
      'التقدم بطلب التسجيل إلكترونياً أو عبر مأمورية الضرائب المختصة جغرافياً/نوعياً.',
      'إجراء المعاينة الميدانية لمقر مزاولة النشاط بواسطة مأمور الضرائب المختص.',
      'إصدار رقم التسجيل الضريبي الموحد وتفعيل حساب الممول على البوابة الإلكترونية.'
    ],
    stepsEn: [
      'Prepare legal entity documents (Commercial Register/Articles) and premises lease/deed.',
      'Submit the registration request electronically or at the competent tax office.',
      'Complete the field inspection of business premises by the tax officer.',
      'Receive the Unified Tax Registration Number and activate the e-portal account.'
    ],
    ref: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020'
  },
  {
    id: 'proc-2',
    titleAr: 'تقديم الإقرارات الضريبية الإلكترونية',
    titleEn: 'Submitting Electronic Tax Returns',
    durationAr: 'شهرياً (للقيمة المضافة) / سنوياً (للدخل)',
    durationEn: 'Monthly (VAT) / Annually (Income Tax)',
    stepsAr: [
      'الدخول إلى المنظومة الضريبية الإلكترونية (ETA Portal / SAP) باسم المستخدم وكلمة المرور.',
      'اختيار نوع الإقرار (ضريبة الدخل، القيمة المضافة، كسب العمل، الخصم والتحصيل).',
      'إدخال بيانات الإيرادات والمصروفات ومطابقتها مع الفواتير والإيصالات الإلكترونية.',
      'سداد الضريبة المستحقة إلكترونياً عبر قنوات الدفع المعتمدة والحصول على إيصال السداد.'
    ],
    stepsEn: [
      'Log in to the Electronic Tax System (ETA Portal / SAP) with your credentials.',
      'Select the return type (Income Tax, VAT, Payroll Tax, Withholding Tax).',
      'Enter revenue and expense data reconciled with e-invoices and e-receipts.',
      'Pay due tax electronically via approved payment channels and save the receipt.'
    ],
    ref: 'قرارات وزير المالية بشأن الإقرارات الضريبية الإلكترونية'
  },
  {
    id: 'proc-3',
    titleAr: 'التعامل مع منظومة الفاتورة الإلكترونية والإيصال الإلكتروني',
    titleEn: 'Operating E-Invoice & E-Receipt Systems',
    durationAr: 'فوري مع كل معاملة بيع أو تقديم خدمة',
    durationEn: 'Real-time with every sale or service transaction',
    stepsAr: [
      'الحصول على شهادة الختم الإلكتروني (E-Seal) للمنشآت الاعتبارية أو التوقيع الإلكتروني للأفراد.',
      'تسجيل أكواد السلع والخدمات بنظام التكويد المصري (EGS) أو الدولي (GS1).',
      'إصدار الفواتير الإلكترونية لمعاملات الشركات (B2B) والإيصالات الإلكترونية للمستهلك النهائي (B2C).',
      'مراجعة الإشعارات الفورية لقبول المستندات على المنظومة لضمان اعتمادها ضريبياً.'
    ],
    stepsEn: [
      'Obtain an E-Seal (companies) or E-Signature (individuals) from an accredited provider.',
      'Register product/service codes under EGS or GS1 standards.',
      'Issue E-Invoices for B2B transactions and E-Receipts for B2C transactions.',
      'Verify real-time acceptance notifications on the portal to ensure tax validity.'
    ],
    ref: 'قانون الإجراءات الضريبية الموحد رقم 206 لسنة 2020'
  },
  {
    id: 'proc-4',
    titleAr: 'التقديم للاستفادة من حزمة التيسيرات الضريبية والحوافز',
    titleEn: 'Applying for Tax Facilitations & Incentives',
    durationAr: 'وفق مواعيد كل مبادرة أو تيسير',
    durationEn: 'According to each initiative/facilitation schedule',
    stepsAr: [
      'تحديد التيسير المناسب لطبيعة النشاط وحجم الأعمال (مثل قانون 152 لسنة 2020 أو تسوية المنازعات).',
      'استيفاء المستندات الداعمة (مثل شهادة جهاز تنمية المشروعات للمشروعات الصغيرة).',
      'تقديم الطلب عبر البوابة الإلكترونية أو وحدة خدمة المستثمرين بمصلحة الضرائب.',
      'متابعة حالة الطلب إلكترونياً واستلام الإخطار الرسمي بالموافقة وتطبيق المعاملة الميسرة.'
    ],
    stepsEn: [
      'Identify the suitable facilitation for your activity and turnover (e.g., Law 152/2020).',
      'Gather supporting documents (such as the MSMEDA classification certificate).',
      'Submit the application via the e-portal or the ETA Investor Services Unit.',
      'Track application status online and receive official approval notification.'
    ],
    ref: 'حزمة التيسيرات الضريبية - وزارة المالية ومصلحة الضرائب المصرية'
  }
];

const INITIAL_TOP_QUESTIONS = [
  { qAr: 'ما شروط الاستفادة من النظام الضريبي المبسط؟', qEn: 'Simplified tax regime eligibility?', count: 1420, trend: '+18%' },
  { qAr: 'كيف أسوي موقفي الضريبي والمنازعات القائمة؟', qEn: 'How to settle tax disputes?', count: 1185, trend: '+24%' },
  { qAr: 'ما المستندات المطلوبة لفتح ملف ضريبي جديد؟', qEn: 'Documents for new tax registration?', count: 960, trend: '+12%' },
  { qAr: 'ما مواعيد تقديم الإقرارات الضريبية السنوية؟', qEn: 'Annual tax return deadlines?', count: 890, trend: '+9%' },
  { qAr: 'كيفية الانضمام لمنظومة الفاتورة والإيصال الإلكتروني؟', qEn: 'Joining E-Invoice & E-Receipt?', count: 740, trend: '+15%' }
];

// ============================================================================
// 2. دالة استدعاء Gemini API مع التراجع الأسي (Exponential Backoff) والالتزام بالقواعد
// ============================================================================
async function callGeminiTaxAssistant({
  userMessage,
  chatHistory,
  facilitations,
  faqs,
  lang,
  officerMode,
  attachedFileText
}) {
  const apiKey = "";
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  // بناء قاعدة المعرفة الموثقة من البيانات الحالية (تتحدث تلقائياً عند التعديل من لوحة التحكم)
  const kbContext = facilitations.map((f, idx) => `
[${idx + 1}] ${f.titleAr} (${f.titleEn})
- الفئة: ${f.category} | الحالة: ${f.status}
- الشرح: ${f.summaryAr}
- الشروط: ${f.conditionsAr.join('؛ ')}
- المستندات: ${f.documentsAr.join('؛ ')}
- الخطوات: ${f.stepsAr.join(' -> ')}
- المرجع الرسمي: ${f.referenceAr}
- السريان والتنبيهات: ${f.effectiveDate} | ${f.deadlineNoteAr}
`).join('\n');

  const faqContext = faqs.map(f => `س: ${f.qAr}\nج: ${f.aAr} (المرجع: ${f.refAr})`).join('\n\n');

  const systemInstruction = `أنت «مساعد ذكي للتيسيرات الضريبية» التابع لوزارة المالية المصرية ومصلحة الضرائب المصرية.
دورك: مساعدة الممولين والمستثمرين (وفي وضع الموظف الداخلي: مساعدة موظفي الإدارة العامة لخدمات المستثمرين) لفهم حزمة التيسيرات الضريبية المصرية بدقة وموثوقية.

قواعد صارمة لا يجوز مخالفتها مطلقاً:
1. الالتزام بالمصادر الرسمية فقط: اعتمد حصرياً على قاعدة المعرفة المرفقة أدناه والقوانين الضريبية المصرية المؤكدة (قانون 152 لسنة 2020، قانون 206 لسنة 2020، قانون 91 لسنة 2005، قانون 67 لسنة 2016، قانون حماية البيانات 151 لسنة 2020). لا تخترع أي نسب مئوية أو أرقام أو شروط غير واردة في المصادر.
2. اللغة: أجب باللغة المطلوبة (${lang === 'ar' ? 'العربية الفصحى المبسطة والواضحة والاحترافية، مع فهم العامية المصرية جيداً' : 'Professional, clear English tailored for foreign investors'}).
3. هيكل الإجابة المنظمة:
   - إجابة مباشرة ومبسطة وواضحة.
   - النقاط العملية أو الشروط أو الخطوات (إن وجدت).
   - **المرجع الرسمي وتاريخ السريان**: اذكر المرجع القانوني/الوزاري وحالة السريان أو أي مهلة محددة في نهاية الإجابة.
   - **تنبيه إرشادي**: اختم دائماً بتنبيه واضح أن هذه المعلومات استرشادية للتيسير على الممولين ولا تُعد فتوى ضريبية أو قراراً ملزماً لمصلحة الضرائب المصرية.
4. الاعتذار والإحالة عند عدم التغطية: إذا سأل المستخدم عن حالة خاصة معقدة، أو تفصيل تشريعي غير مغطى في قاعدة المعرفة، أو طلب فتوى قانونية ملزمة، اعتذر بوضوح وشفافية عن عدم توافر المعلومة التفصيلية في قاعدة المعرفة الحالية، ووجّهه لاستخدام زر «إحالة لموظف مختص» لرفع ملخص المحادثة للإدارة العامة لخدمات المستثمرين.
5. حماية البيانات الشخصية (قانون 151 لسنة 2020): إذا كتب المستخدم رقماً قومياً (14 رقماً) أو رقم تسجيل ضريبي (9 أرقام) أو طلب فحص ملفه الشخصي، نبّهه فوراً بعدم مشاركة أي بيانات شخصية أو ضريبية سرية حفاظاً على خصوصيته.
6. وضع الموظف الداخلي (${officerMode ? 'مُفعّل حالياً' : 'غير مُفعّل'}): إذا كان مُفعّلاً، أضف قسماً موجزاً بعنوان [ملخص السند القانوني ونقاط التحقق للموظف] لمساعدة موظف خدمة المستثمرين أثناء المقابلة.
7. في نهاية ردك تماماً، أضف سطراً يبدأ بـ "SUGGESTIONS:" متبوعاً بـ 3 أسئلة متابعة ذكية ومختصرة مرتبطة بسياق السؤال مفصولة بعلامة "|" (مثال: SUGGESTIONS: ما المستندات المطلوبة؟ | كيف أقدم الطلب إلكترونياً؟ | ما مواعيد التقديم؟).`;

  const fullUserPrompt = attachedFileText
    ? `محتوى مرفق من المستخدم:\n"""\n${attachedFileText.slice(0, 3000)}\n"""\n\nاستفسار المستخدم: ${userMessage}`
    : userMessage;

  const contents = [
    {
      role: 'user',
      parts: [{ text: `قاعدة المعرفة الرسمية المعتمدة:\n${kbContext}\n\nالأسئلة الشائعة:\n${faqContext}` }]
    },
    {
      role: 'model',
      parts: [{ text: 'تم استيعاب قاعدة المعرفة الرسمية لمصلحة الضرائب المصرية ووزارة المالية. أنا جاهز للرد بدقة وموثوقية وفق الضوابط.' }]
    },
    ...chatHistory.slice(-6).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    })),
    {
      role: 'user',
      parts: [{ text: fullUserPrompt }]
    }
  ];

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    }
  };

  // تنفيذ المحاولة مع التراجع الأسي
  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const result = await response.json();
      const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error('Empty response from Gemini');
      }

      // استخراج الأسئلة المقترحة الثلاثة من نهاية النص
      let cleanText = rawText;
      let suggestions = lang === 'ar'
        ? ['ما المستندات المطلوبة للاستفادة؟', 'ما هي خطوات التقديم الإلكتروني؟', 'هل توجد مهلة محددة للتقديم؟']
        : ['What documents are required?', 'How to apply electronically?', 'Is there a specific deadline?'];

      const sugMatch = rawText.match(/SUGGESTIONS:\s*(.+)$/m);
      if (sugMatch && sugMatch[1]) {
        const parsed = sugMatch[1].split('|').map(s => s.trim()).filter(Boolean);
        if (parsed.length > 0) {
          suggestions = parsed.slice(0, 3);
        }
        cleanText = rawText.replace(/SUGGESTIONS:\s*(.+)$/m, '').trim();
      }

      const isUncovered =
        cleanText.includes('أعتذر') ||
        cleanText.includes('غير متوفر') ||
        cleanText.includes('غير مغطى') ||
        cleanText.toLowerCase().includes('apologize') ||
        cleanText.toLowerCase().includes('not covered');

      return { text: cleanText, suggestions, isUncovered };
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise(res => setTimeout(res, delays[attempt]));
      } else {
        // احتياطي ذكي محلي مستند إلى قاعدة المعرفة في حال تعذر الاتصال بالشبكة
        return generateFallbackKnowledgeResponse(userMessage, facilitations, lang, officerMode);
      }
    }
  }
}

// استجابة احتياطية ذكية من قاعدة المعرفة المحلية لضمان عمل المساعد في كل الظروف
function generateFallbackKnowledgeResponse(query, facilitations, lang, officerMode) {
  const q = query.toLowerCase();
  let matched = facilitations[0];

  if (q.includes('منازع') || q.includes('نزاع') || q.includes('تسوي') || q.includes('dispute') || q.includes('settle')) {
    matched = facilitations.find(f => f.id === 'fac-2') || facilitations[0];
  } else if (q.includes('جديد') || q.includes('بدء') || q.includes('تسجيل') || q.includes('new') || q.includes('start')) {
    matched = facilitations.find(f => f.id === 'fac-3') || facilitations[0];
  } else if (q.includes('فاتور') || q.includes('إيصال') || q.includes('ايصال') || q.includes('invoice') || q.includes('receipt')) {
    matched = facilitations.find(f => f.id === 'fac-4') || facilitations[0];
  } else if (q.includes('استثمار') || q.includes('تصدير') || q.includes('رد') || q.includes('invest') || q.includes('export')) {
    matched = facilitations.find(f => f.id === 'fac-5') || facilitations[0];
  } else if (q.includes('فرد') || q.includes('مهن') || q.includes('إقرار') || q.includes('اقرار') || q.includes('individual')) {
    matched = facilitations.find(f => f.id === 'fac-6') || facilitations[0];
  }

  if (lang === 'ar') {
    const officerNote = officerMode
      ? `\n\n📌 **[ملخص السند القانوني ونقاط التحقق للموظف]**:\n- التحقق من استيفاء الممول لشرط: ${matched.conditionsAr[0]}\n- مطابقة المستندات: ${matched.documentsAr.join('، ')}.`
      : '';

    return {
      text: `بناءً على قاعدة المعرفة الرسمية لمصلحة الضرائب المصرية ووزارة المالية، إليك التفاصيل المتعلقة بـ **${matched.titleAr}**:\n\n**ملخص التيسير:**\n${matched.summaryAr}\n\n**أهم شروط الاستفادة:**\n${matched.conditionsAr.map(c => `• ${c}`).join('\n')}\n\n**المستندات المطلوبة:**\n${matched.documentsAr.map(d => `• ${d}`).join('\n')}\n\n**الخطوات العملية:**\n${matched.stepsAr.map((s, i) => `${i + 1}. ${s}`).join('\n')}${officerNote}\n\n---\n📚 **المرجع الرسمي:** ${matched.referenceAr}\n📅 **حالة السريان:** ${matched.effectiveDate} (${matched.deadlineNoteAr})\n⚖️ **تنبيه إرشادي:** هذه المعلومات استرشادية للتيسير على الممولين والمستثمرين ولا تُعد فتوى ضريبية أو قراراً ملزماً لمصلحة الضرائب المصرية.`,
      suggestions: [
        'ما هي شروط الاستفادة بالتفصيل؟',
        'كيف أقدم الطلب إلكترونياً؟',
        'هل توجد تيسيرات أخرى تنطبق على نشاطي؟'
      ],
      isUncovered: false
    };
  } else {
    return {
      text: `Based on the official Egyptian Tax Authority (ETA) and Ministry of Finance knowledge base, here are the details regarding **${matched.titleEn}**:\n\n**Overview:**\n${matched.summaryEn}\n\n**Key Eligibility Conditions:**\n${matched.conditionsEn.map(c => `• ${c}`).join('\n')}\n\n**Required Documents:**\n${matched.documentsEn.map(d => `• ${d}`).join('\n')}\n\n**Actionable Steps:**\n${matched.stepsEn.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n---\n📚 **Official Reference:** ${matched.referenceEn}\n📅 **Validity:** ${matched.effectiveDate} (${matched.deadlineNoteEn})\n⚖️ **Advisory Disclaimer:** This information is provided for guidance only and does not constitute a binding tax ruling by the Egyptian Tax Authority.`,
      suggestions: [
        'What are the exact required documents?',
        'How do I apply via the ETA portal?',
        'Are there other incentives for foreign investors?'
      ],
      isUncovered: false
    };
  }
}

// ============================================================================
// 3. المكون الرئيسي للتطبيق (App)
// ============================================================================
export default function App() {
  // حالة اللغة والاتجاه (ar = RTL, en = LTR)
  const [lang, setLang] = useState('ar');
  const isAr = lang === 'ar';

  // المسار: 'external' (الممولين والمستثمرين) أو 'internal' (مساعد موظفي مصلحة الضرائب)
  const [userTrack, setUserTrack] = useState('external');

  // التبويب النشط
  const [activeTab, setActiveTab] = useState('home');

  // قاعدة المعرفة القابلة للتحديث الفوري من لوحة التحكم
  const [facilitations, setFacilitations] = useState(INITIAL_FACILITATIONS);
  const [faqs, setFaqs] = useState(INITIAL_FAQS);
  const [topQuestions, setTopQuestions] = useState(INITIAL_TOP_QUESTIONS);

  // سجل التذاكر المحالة للموظفين والأسئلة غير المغطاة
  const [escalatedTickets, setEscalatedTickets] = useState([
    {
      id: 'TKT-2025-884',
      date: '2025-05-10 11:30',
      topicAr: 'استفسار حول تطبيق التيسيرات الضريبية على شركات المناطق الحرة الخاصة',
      summaryAr: 'استفسر المستثمر عن مدى خضوع نشاطه بنظام المناطق الحرة الخاصة للضريبة المبسطة أم أحكام قانون الاستثمار.',
      status: 'pending'
    }
  ]);

  // حالة المساعد الذكي التفاعلي
  const [messages, setMessages] = useState([
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: 'أهلاً بك في **المساعد الذكي للتيسيرات الضريبية** التابع لوزارة المالية ومصلحة الضرائب المصرية.\n\nيمكنني مساعدتك في فهم حزمة التيسيرات الضريبية، وشروط الاستفادة، والمستندات المطلوبة، وخطوات التسجيل وتقديم الإقرارات وتسوية المنازعات الضريبية باللغة العربية أو الإنجليزية.\n\n🛡️ **تنبيه الخصوصية:** حفاظاً على سرية بياناتك ووفقاً لقانون حماية البيانات الشخصية رقم 151 لسنة 2020، يُرجى عدم إدخال الرقم القومي أو رقم التسجيل الضريبي.',
      suggestions: [
        'ما المقصود بالتيسيرات الضريبية؟',
        'ما الفرق بين النظام الضريبي المبسط والنظام العام؟',
        'كيف يمكنني تسوية الموقف الضريبي؟'
      ],
      isUncovered: false
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null); // { name, content }
  const [privacyWarning, setPrivacyWarning] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState(null);
  const [escalationModal, setEscalationModal] = useState(null);

  // نافذة سياسة الخصوصية
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  // إشعار عائم (Toast) بدلاً من alert()
  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  // تحديث الرسالة الترحيبية عند تبديل اللغة لأول مرة إذا لم تبدأ محادثة
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'welcome-msg') {
      setMessages([
        {
          id: 'welcome-msg',
          role: 'assistant',
          text: isAr
            ? 'أهلاً بك في **المساعد الذكي للتيسيرات الضريبية** التابع لوزارة المالية ومصلحة الضرائب المصرية.\n\nيمكنني مساعدتك في فهم حزمة التيسيرات الضريبية، وشروط الاستفادة، والمستندات المطلوبة، وخطوات التسجيل وتقديم الإقرارات وتسوية المنازعات الضريبية.\n\n🛡️ **تنبيه الخصوصية:** حفاظاً على سرية بياناتك ووفقاً لقانون حماية البيانات الشخصية رقم 151 لسنة 2020، يُرجى عدم إدخال الرقم القومي أو رقم التسجيل الضريبي.'
            : 'Welcome to the **Smart Tax Facilitation Assistant** for the Egyptian Ministry of Finance & Egyptian Tax Authority (ETA).\n\nI can help you understand Egypt’s Tax Facilitation Package, eligibility conditions, required documents, registration, e-filing, and dispute settlement.\n\n🛡️ **Privacy Notice:** In compliance with Egyptian Personal Data Protection Law No. 151 of 2020, please do not enter your National ID or Tax Registration Number.',
          suggestions: isAr
            ? [
                'ما المقصود بالتيسيرات الضريبية؟',
                'ما الفرق بين النظام الضريبي المبسط والنظام العام؟',
                'كيف يمكنني تسوية الموقف الضريبي؟'
              ]
            : [
                'What is the Tax Facilitation Package?',
                'Difference between Simplified and General tax regimes?',
                'How can I settle existing tax disputes?'
              ],
          isUncovered: false
        }
      ]);
    }
  }, [lang]);

  // إرسال رسالة للمساعد الذكي
  const handleSendMessage = async (customText = null) => {
    const textToSend = (customText !== null ? customText : inputQuery).trim();
    if (!textToSend && !attachedFile) return;

    // فحص حماية البيانات الشخصية (كشف الرقم القومي 14 رقم أو رقم التسجيل الضريبي 9 أرقام)
    const sensitivePattern = /\b\d{9}\b|\b\d{14}\b/;
    if (sensitivePattern.test(textToSend)) {
      setPrivacyWarning(true);
      showToast(
        isAr
          ? 'تم حجب الإرسال: يُرجى إزالة الرقم القومي أو رقم التسجيل الضريبي لحماية خصوصيتك.'
          : 'Submission blocked: Please remove National ID or Tax Registration Number to protect your privacy.'
      );
      return;
    }
    setPrivacyWarning(false);

    const userMsgObj = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: textToSend || (isAr ? `تحليل المستند المرفق: ${attachedFile?.name}` : `Analyze attached file: ${attachedFile?.name}`),
      attachmentName: attachedFile?.name || null
    };

    const currentAttachmentText = attachedFile?.content || null;
    setMessages(prev => [...prev, userMsgObj]);
    if (customText === null) setInputQuery('');
    setAttachedFile(null);
    setIsTyping(true);

    // تحديث عداد الأسئلة الأكثر تكراراً
    setTopQuestions(prev => {
      const updated = [...prev];
      updated[0] = { ...updated[0], count: updated[0].count + 1 };
      return updated;
    });

    const aiResponse = await callGeminiTaxAssistant({
      userMessage: userMsgObj.text,
      chatHistory: messages,
      facilitations,
      faqs,
      lang,
      officerMode: userTrack === 'internal',
      attachedFileText: currentAttachmentText
    });

    const botMsgObj = {
      id: `b-${Date.now()}`,
      role: 'assistant',
      text: aiResponse.text,
      suggestions: aiResponse.suggestions,
      isUncovered: aiResponse.isUncovered
    };

    setMessages(prev => [...prev, botMsgObj]);
    setIsTyping(false);
  };

  // بدء المحادثة بسؤال محدد من أي قسم في المنصة
  const askAssistantDirectly = (questionText) => {
    setActiveTab('assistant');
    setTimeout(() => {
      handleSendMessage(questionText);
    }, 150);
  };

  // إحالة المحادثة إلى موظف مختص مع توليد ملخص تلقائي
  const handleEscalateToOfficer = () => {
    const lastUserMsgs = messages.filter(m => m.role === 'user').slice(-2).map(m => m.text).join(' | ');
    const ticketId = `TKT-2025-${Math.floor(100 + Math.random() * 900)}`;
    const newTicket = {
      id: ticketId,
      date: new Date().toLocaleString(isAr ? 'ar-EG' : 'en-US'),
      topicAr: lastUserMsgs || 'استفسار ضريبي محال من المساعد الذكي',
      summaryAr: `ملخص المحادثة المحالة للإدارة العامة لخدمات المستثمرين: سأل الممول عن (${lastUserMsgs || 'حالة ضريبية خاصة'}). تم توجيهه للمختص لاستكمال الإفادة الرسمية.`,
      status: 'pending'
    };
    setEscalatedTickets(prev => [newTicket, ...prev]);
    setEscalationModal(newTicket);
  };

  // التعرف الصوتي (Web Speech API)
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast(
        isAr
          ? 'المتصفح الحالي لا يدعم الإدخال الصوتي المباشر، يمكنك كتابة استفسارك نصياً.'
          : 'Your browser does not support direct voice input; please type your query.'
      );
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = isAr ? 'ar-EG' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => {
      setIsListening(false);
      showToast(isAr ? 'تعذر التقاط الصوت، يرجى المحاولة مرة أخرى.' : 'Could not capture audio, please try again.');
    };
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInputQuery(prev => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognition.start();
  };

  // رفع ملف نصي أو مستند ممسوح ضوئياً
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAttachedFile({
          name: file.name,
          content: ev.target?.result || ''
        });
        showToast(isAr ? `تم إرفاق الملف: ${file.name}` : `File attached: ${file.name}`);
      };
      reader.readAsText(file);
    } else {
      // محاكاة استخراج النص من مستند ممسوح ضوئياً (OCR) مع إرفاق اسمه
      setAttachedFile({
        name: file.name,
        content: `[مستند مرفق / ممسوح ضوئياً باسم: ${file.name}] يطلب المستخدم توضيح التيسيرات الضريبية أو الإجراءات المرتبطة بهذا المستند.`
      });
      showToast(
        isAr
          ? `تم استلام المستند (${file.name}) وتجهيزه للتحليل الضريبي.`
          : `Document (${file.name}) received and prepared for tax analysis.`
      );
    }
    e.target.value = '';
  };

  // عناصر القائمة الرئيسية
  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home', icon: Landmark },
    { id: 'assistant', labelAr: 'المساعد الذكي', labelEn: 'AI Assistant', icon: MessageSquare, badge: 'AI' },
    { id: 'library', labelAr: 'مكتبة التيسيرات', labelEn: 'Facilitations Library', icon: BookOpen },
    { id: 'procedures', labelAr: 'دليل الإجراءات', labelEn: 'Procedures Guide', icon: Compass },
    { id: 'eligibility', labelAr: 'اختبار الأهلية', labelEn: 'Eligibility Check', icon: CheckCircle2 },
    { id: 'faq', labelAr: 'الأسئلة الشائعة', labelEn: 'FAQs', icon: HelpCircle },
    { id: 'admin', labelAr: 'لوحة الإدارة', labelEn: 'Admin & Analytics', icon: LayoutDashboard },
    { id: 'contact', labelAr: 'اتصل بنا والدعم', labelEn: 'Contact & Support', icon: PhoneCall }
  ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#0A2540] font-sans selection:bg-[#C5A059] selection:text-white"
    >
      {/* إشعار Toast علوي */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0A2540] text-white border border-[#C5A059] px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <Info className="w-5 h-5 text-[#D4AF37] shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* الشريط الحكومي العلوي (هوية وزارة المالية ومصلحة الضرائب المصرية) */}
      <div className="bg-[#06182B] text-white/90 text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#D4AF37]">
              <Landmark className="w-3.5 h-3.5" />
              {isAr ? 'جمهورية مصر العربية • وزارة المالية • مصلحة الضرائب المصرية' : 'Arab Republic of Egypt • Ministry of Finance • Egyptian Tax Authority'}
            </span>
            <span className="hidden md:inline text-white/40">|</span>
            <span className="hidden md:inline text-white/75">
              {isAr ? 'الخط الساخن الموحد: 16395' : 'Unified Hotline: 16395'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* مبدل المسار: خارجي (ممولين/مستثمرين) vs داخلي (موظفي الإدارة العامة لخدمات المستثمرين) */}
            <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15">
              <button
                onClick={() => {
                  setUserTrack('external');
                  showToast(isAr ? 'تم التبديل إلى: بوابة الممولين والمستثمرين' : 'Switched to: Taxpayers & Investors Portal');
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                  userTrack === 'external'
                    ? 'bg-[#1E6091] text-white shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                {isAr ? 'بوابة الممولين والمستثمرين' : 'Taxpayers Portal'}
              </button>
              <button
                onClick={() => {
                  setUserTrack('internal');
                  showToast(isAr ? 'تم تفعيل: المسار الداخلي لموظفي خدمات المستثمرين' : 'Activated: Internal Tax Officers Track');
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                  userTrack === 'internal'
                    ? 'bg-[#C5A059] text-[#0A2540] font-bold shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                {isAr ? 'المسار الداخلي للموظفين' : 'Internal Officer Track'}
              </button>
            </div>

            {/* مبدل اللغة (عربي / EN) */}
            <button
              onClick={() => setLang(prev => (prev === 'ar' ? 'en' : 'ar'))}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
              title={isAr ? 'Switch to English for Foreign Investors' : 'التبديل إلى اللغة العربية'}
            >
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{isAr ? 'English (Investors)' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* شريط تنبيه المسار الداخلي للموظفين عند تفعيله */}
      {userTrack === 'internal' && (
        <div className="bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#C5A059] text-[#0A2540] px-4 py-2 text-xs font-bold shadow-inner">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? 'وضع المسار الداخلي مُفعّل: أداة مساندة موظفي الإدارة العامة لخدمات المستثمرين ومختصي مصلحة الضرائب المصرية (عرض السند القانوني ونقاط التحقق السريع).'
                  : 'Internal Officer Track Active: Decision-support tool for ETA Investor Services Specialists (Displays legal citations & rapid verification checklists).'}
              </span>
            </div>
            <button
              onClick={() => setActiveTab('assistant')}
              className="underline hover:opacity-80"
            >
              {isAr ? 'الانتقال لمساعد الموظف ←' : 'Go to Officer Assistant →'}
            </button>
          </div>
        </div>
      )}

      {/* الهيدر الرئيسي وشريط التنقل */}
      <header className="bg-[#0A2540] text-white shadow-lg sticky top-0 z-40 border-b border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* الشعار والهوية */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E6091] to-[#0A2540] border-2 border-[#C5A059] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Scale className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                  {isAr ? 'مساعد ذكي للتيسيرات الضريبية' : 'Smart Tax Facilitation Assistant'}
                </h1>
                <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/40 px-2 py-0.5 rounded-full font-semibold">
                  {isAr ? 'منصة رسمية ذكية' : 'Official AI Portal'}
                </span>
              </div>
              <p className="text-xs text-[#38BDF8] font-medium mt-0.5">
                {isAr
                  ? 'معًا نحو فهم أسهل للتيسيرات الضريبية وخدمات أكثر كفاءة للممولين والمستثمرين'
                  : 'Together towards easier understanding of tax facilitations & more efficient services'}
              </p>
            </div>
          </div>

          {/* أزرار سريعة في الهيدر */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="text-xs text-white/80 hover:text-[#D4AF37] flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
              <span className="hidden sm:inline">{isAr ? 'حوكمة البيانات (قانون 151/2020)' : 'Data Privacy (Law 151/2020)'}</span>
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className="bg-gradient-to-r from-[#C5A059] to-[#D4AF37] hover:brightness-110 text-[#0A2540] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isAr ? 'ابدأ المحادثة الآن' : 'Start Chat Now'}</span>
            </button>
          </div>
        </div>

        {/* شريط التبويبات المتجاوب */}
        <nav className="bg-[#0D2E4E] border-t border-white/10 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 py-1.5 min-w-max">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#1E6091] text-white shadow-sm border border-[#38BDF8]/40'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D4AF37]' : 'text-[#38BDF8]'}`} />
                  <span>{isAr ? item.labelAr : item.labelEn}</span>
                  {item.badge && (
                    <span className="text-[10px] bg-[#C5A059] text-[#0A2540] px-1.5 py-0.2 rounded font-extrabold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* المحتوى الرئيسي المتغير حسب التبويب */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        {activeTab === 'home' && (
          <HomeSection
            isAr={isAr}
            userTrack={userTrack}
            facilitations={facilitations}
            topQuestions={topQuestions}
            onNavigate={setActiveTab}
            onAskQuestion={askAssistantDirectly}
            onOpenPrivacy={() => setShowPrivacyModal(true)}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantSection
            isAr={isAr}
            userTrack={userTrack}
            messages={messages}
            inputQuery={inputQuery}
            setInputQuery={setInputQuery}
            isTyping={isTyping}
            isListening={isListening}
            attachedFile={attachedFile}
            setAttachedFile={setAttachedFile}
            privacyWarning={privacyWarning}
            copiedMsgId={copiedMsgId}
            setCopiedMsgId={setCopiedMsgId}
            onSend={handleSendMessage}
            onVoiceToggle={toggleVoiceInput}
            onFileUpload={handleFileUpload}
            onEscalate={handleEscalateToOfficer}
            showToast={showToast}
          />
        )}

        {activeTab === 'library' && (
          <LibrarySection
            isAr={isAr}
            facilitations={facilitations}
            onAskAssistant={askAssistantDirectly}
          />
        )}

        {activeTab === 'procedures' && (
          <ProceduresSection
            isAr={isAr}
            procedures={PROCEDURES_GUIDE}
            onAskAssistant={askAssistantDirectly}
          />
        )}

        {activeTab === 'eligibility' && (
          <EligibilitySection
            isAr={isAr}
            facilitations={facilitations}
            onAskAssistant={askAssistantDirectly}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'faq' && (
          <FaqSection
            isAr={isAr}
            faqs={faqs}
            onAskAssistant={askAssistantDirectly}
          />
        )}

        {activeTab === 'admin' && (
          <AdminSection
            isAr={isAr}
            facilitations={facilitations}
            setFacilitations={setFacilitations}
            faqs={faqs}
            setFaqs={setFaqs}
            topQuestions={topQuestions}
            escalatedTickets={escalatedTickets}
            setEscalatedTickets={setEscalatedTickets}
            showToast={showToast}
          />
        )}

        {activeTab === 'contact' && (
          <ContactSection
            isAr={isAr}
            showToast={showToast}
            onOpenPrivacy={() => setShowPrivacyModal(true)}
          />
        )}
      </main>

      {/* نافذة تأكيد إحالة المحادثة لموظف مختص */}
      {escalationModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border-t-4 border-[#C5A059]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#0A2540] text-[#D4AF37] flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0A2540]">
                    {isAr ? 'تمت الإحالة لموظف مختص بنجاح' : 'Escalated to Tax Specialist Successfully'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr ? 'الإدارة العامة لخدمات المستثمرين - مصلحة الضرائب المصرية' : 'General Directorate of Investor Services - ETA'}
                  </p>
                </div>
              </div>
              <button onClick={() => setEscalationModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-slate-500">{isAr ? 'رقم تذكرة المتابعة:' : 'Tracking Ticket ID:'}</span>
                <span className="font-mono font-bold text-[#1E6091]">{escalationModal.id}</span>
              </div>
              <div>
                <span className="text-slate-500 block mb-1">{isAr ? 'ملخص المحادثة المُرسل للمختص:' : 'Conversation Summary Sent:'}</span>
                <p className="text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 text-xs leading-relaxed">
                  {escalationModal.summaryAr}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-500 mb-5">
              {isAr
                ? 'تم حفظ ملخص الاستفسار في لوحة متابعة الإدارة دون تضمين أي بيانات شخصية حساسة، ويمكنك المتابعة عبر الخط الساخن 16395 برقم التذكرة.'
                : 'Your inquiry summary has been logged in the administration dashboard without sensitive personal data. Follow up via Hotline 16395 using your ticket ID.'}
            </p>

            <button
              onClick={() => setEscalationModal(null)}
              className="w-full bg-[#0A2540] hover:bg-[#1E6091] text-white font-bold py-2.5 rounded-xl transition-colors"
            >
              {isAr ? 'إغلاق والعودة للمساعد' : 'Close & Return to Assistant'}
            </button>
          </div>
        </div>
      )}

      {/* نافذة سياسة الخصوصية وحماية البيانات (قانون 151 لسنة 2020) */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border-t-4 border-[#1E6091] max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-3 border-b">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#1E6091]" />
                <h3 className="font-bold text-lg text-[#0A2540]">
                  {isAr ? 'سياسة الخصوصية وحماية البيانات وسرية المعلومات الضريبية' : 'Privacy Policy & Tax Data Confidentiality'}
                </h3>
              </div>
              <button onClick={() => setShowPrivacyModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-bold text-[#0A2540] mb-1">
                  {isAr ? '1. الالتزام بقانون حماية البيانات الشخصية رقم 151 لسنة 2020' : '1. Compliance with Personal Data Protection Law No. 151 of 2020'}
                </h4>
                <p>
                  {isAr
                    ? 'تلتزم منصة «مساعد ذكي للتيسيرات الضريبية» بأعلى معايير الخصوصية الرقمية، ولا تطلب أو تخزن أو تعالج أي بيانات شخصية محددة للهوية مثل الرقم القومي أو رقم التسجيل الضريبي أو كلمات المرور.'
                    : 'The Smart Tax Facilitation Assistant adheres to strict digital privacy standards and neither requests, stores, nor processes personally identifiable information such as National IDs, Tax Registration Numbers, or passwords.'}
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="font-bold text-[#0A2540] mb-1">
                  {isAr ? '2. سرية البيانات الضريبية (قانون الإجراءات الضريبية الموحد 206 لسنة 2020)' : '2. Tax Confidentiality (Unified Tax Procedures Law No. 206 of 2020)'}
                </h4>
                <p>
                  {isAr
                    ? 'تُحاط كافة الاستفسارات بسرية تامة، ولا يتم عرض بيانات أو استفسارات أي مستخدم لمستخدم آخر. كما يتم حجب أي أرقام تعريفية تلقائياً لحماية الممول.'
                    : 'All inquiries are treated with strict confidentiality, and no user data is visible to other users. Identification numbers are automatically blocked to protect taxpayers.'}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h4 className="font-bold text-[#0A2540] mb-1">
                  {isAr ? '3. الطبيعة الاسترشادية للمخرجات' : '3. Advisory Nature of Outputs'}
                </h4>
                <p>
                  {isAr
                    ? 'المعلومات والإجابات المقدمة عبر المساعد الذكي وأدوات المنصة هي معلومات استرشادية مبسطة مستندة إلى النصوص التشريعية الرسمية، ولا تُعد فتوى ضريبية أو قراراً إدارياً ملزماً لمصلحة الضرائب المصرية.'
                    : 'Information provided by the Smart Assistant and platform tools is for simplified guidance based on official legislation and does not constitute a binding tax ruling by the Egyptian Tax Authority.'}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="bg-[#0A2540] hover:bg-[#1E6091] text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
              >
                {isAr ? 'فهمت ذلك' : 'Understood'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* الفوتر الحكومي */}
      <footer className="bg-[#0A2540] text-white/80 border-t-4 border-[#C5A059] mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Scale className="w-6 h-6 text-[#D4AF37]" />
              <span className="font-bold text-white text-base">
                {isAr ? 'مساعد ذكي للتيسيرات الضريبية' : 'Smart Tax Facilitation Assistant'}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-white/70">
              {isAr
                ? 'منصة رقمية ذكية لخدمة الممولين والمستثمرين وتمكينهم من الاستفادة من حزمة التيسيرات الضريبية الصادرة عن وزارة المالية ومصلحة الضرائب المصرية.'
                : 'An intelligent digital platform serving taxpayers and investors to benefit from the Tax Facilitation Package issued by the Egyptian Ministry of Finance & ETA.'}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#D4AF37] text-sm mb-3">
              {isAr ? 'روابط سريعة وأدوات تفاعلية' : 'Quick Links & Interactive Tools'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('assistant')} className="hover:text-[#38BDF8] transition-colors">
                  {isAr ? '• المساعد الذكي التفاعلي (محادثة فورية)' : '• Interactive AI Tax Assistant'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('library')} className="hover:text-[#38BDF8] transition-colors">
                  {isAr ? '• مكتبة التيسيرات الضريبية المصنفة' : '• Categorized Tax Facilitations Library'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('eligibility')} className="hover:text-[#38BDF8] transition-colors">
                  {isAr ? '• اختبار الأهلية للاستفادة من التيسيرات' : '• Tax Facilitation Eligibility Checker'}
                </button>
              </li>
              <li>
                <button onClick={() => setShowPrivacyModal(true)} className="hover:text-[#38BDF8] transition-colors">
                  {isAr ? '• سياسة الخصوصية وحماية البيانات (قانون 151/2020)' : '• Privacy Policy & Data Protection (Law 151/2020)'}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#D4AF37] text-sm mb-3">
              {isAr ? 'القنوات الرسمية المعتمدة' : 'Official Accredited Channels'}
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>{isAr ? '• مركز الاتصالات المتكامل لمصلحة الضرائب: 16395' : '• ETA Integrated Call Center: 16395'}</li>
              <li>{isAr ? '• الإدارة العامة لخدمات المستثمرين - وزارة المالية' : '• General Directorate of Investor Services - MoF'}</li>
              <li>{isAr ? '• البوابة الإلكترونية لمصلحة الضرائب المصرية: eta.gov.eg' : '• Egyptian Tax Authority Portal: eta.gov.eg'}</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#06182B] py-3 px-4 text-center text-[11px] text-white/60 border-t border-white/10">
          {isAr
            ? 'جميع المعلومات المقدمة عبر المنصة استرشادية ومستندة إلى التشريعات والقرارات الرسمية السارية لوزارة المالية ومصلحة الضرائب المصرية.'
            : 'All information provided on this platform is advisory and based on active official legislation and decrees of the Egyptian Ministry of Finance & ETA.'}
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// القسم 1: الصفحة الرئيسية (HomeSection)
// ============================================================================
function HomeSection({ isAr, userTrack, facilitations, topQuestions, onNavigate, onAskQuestion, onOpenPrivacy }) {
  const quickSampleQuestions = isAr
    ? [
        'ما المقصود بالتيسيرات الضريبية؟',
        'ما هي التيسيرات المتاحة للممولين؟',
        'كيف أستفيد من التسهيلات الضريبية؟',
        'ما المستندات المطلوبة للاستفادة من التيسيرات؟',
        'ما إجراءات التسجيل الضريبي؟',
        'كيف يمكنني تسوية الموقف الضريبي؟',
        'ما الالتزامات الضريبية المفروضة على المنشآت؟',
        'ما الفرق بين النظام الضريبي المبسط والنظام العام؟'
      ]
    : [
        'What is the Tax Facilitation Package?',
        'What facilitations are available for investors?',
        'How do I benefit from tax facilitations?',
        'What documents are required?',
        'What are the tax registration procedures?',
        'How can I settle my tax status?',
        'What are the tax obligations on enterprises?',
        'Difference between Simplified and General tax regimes?'
      ];

  const servicesCards = [
    {
      id: 'assistant',
      icon: Sparkles,
      titleAr: 'المساعد الذكي التفاعلي (24/7)',
      titleEn: 'Interactive AI Tax Assistant (24/7)',
      descAr: 'اطرح استفسارك بالعربية الفصحى أو العامية المصرية أو الإنجليزية، واحصل على إجابة موثقة بالمراجع القانونية وحالة السريان.',
      descEn: 'Ask your question in Arabic or English and get instant answers backed by official legal references and validity dates.',
      color: 'from-[#0A2540] to-[#1E6091]'
    },
    {
      id: 'library',
      icon: BookOpen,
      titleAr: 'مكتبة التيسيرات الضريبية',
      titleEn: 'Tax Facilitations Library',
      descAr: 'استعراض شامل للتيسيرات مصنفة حسب الفئة (الأفراد، المشروعات الصغيرة، المستثمرين، المنشآت الجديدة، المنازعات).',
      descEn: 'Comprehensive catalog categorized by segment (Individuals, MSMEs, Investors, Startups, Dispute Settlement).',
      color: 'from-[#1E6091] to-[#0284C7]'
    },
    {
      id: 'eligibility',
      icon: CheckCircle2,
      titleAr: 'اختبار الأهلية التفاعلي',
      titleEn: 'Interactive Eligibility Checker',
      descAr: 'أجب على 5 أسئلة بسيطة حول طبيعة وحجم نشاطك لتتعرف فوراً على التيسيرات والإجراءات المقترحة لحالتك.',
      descEn: 'Answer 5 simple questions about your business activity and size to discover applicable tax facilitations.',
      color: 'from-[#0A2540] to-[#0F4C81]'
    },
    {
      id: 'procedures',
      icon: Compass,
      titleAr: 'دليل الإجراءات والمنظومة الإلكترونية',
      titleEn: 'Procedures & E-Systems Guide',
      descAr: 'أدلة إرشادية خطوة بخطوة للتسجيل الضريبي، وتقديم الإقرارات، والفاتورة الإلكترونية والإيصال الإلكتروني.',
      descEn: 'Step-by-step guides for tax registration, e-filing, e-invoicing, and e-receipt integration.',
      color: 'from-[#1E3A5F] to-[#1E6091]'
    }
  ];

  return (
    <div className="space-y-8">
      {/* قسم البطل (Hero Banner) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A2540] via-[#0F355B] to-[#1E6091] text-white p-6 sm:p-10 lg:p-12 shadow-2xl border border-[#C5A059]/40">
        {/* عناصر زخرفية هندسية */}
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#C5A059]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-[#C5A059]/50 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#D4AF37]">
              <Award className="w-4 h-4" />
              <span>
                {userTrack === 'internal'
                  ? (isAr ? 'المسار الداخلي: دعم موظفي الإدارة العامة لخدمات المستثمرين' : 'Internal Track: ETA Investor Services Support')
                  : (isAr ? 'التحول الرقمي الذكي • مصلحة الضرائب المصرية' : 'Smart Digital Transformation • Egyptian Tax Authority')}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {isAr ? 'مساعد ذكي للتيسيرات الضريبية' : 'Smart Tax Facilitation Assistant'}
            </h2>

            <p className="text-base sm:text-lg text-[#D4AF37] font-bold">
              {isAr
                ? '«معًا نحو فهم أسهل للتيسيرات الضريبية وخدمات أكثر كفاءة للممولين والمستثمرين»'
                : '“Together towards easier understanding of tax facilitations & more efficient services for taxpayers and investors”'}
            </p>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
              {isAr
                ? 'منصة إلكترونية ذكية تعتمد على الذكاء الاصطناعي لتمكين الممولين والمستثمرين وأصحاب المنشآت من فهم حزمة التيسيرات والحوافز الضريبية، وشروط الاستفادة منها، والمستندات والإجراءات المطلوبة بدقة وموثوقية مستندة إلى التشريعات الرسمية السارية.'
                : 'An AI-powered digital platform empowering taxpayers, investors, and enterprises to understand Egypt’s Tax Facilitation Package, eligibility criteria, required documents, and procedures based on active official legislation.'}
            </p>

            {/* أزرار الإجراء الرئيسية */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => onNavigate('assistant')}
                className="bg-gradient-to-r from-[#C5A059] to-[#D4AF37] hover:brightness-110 text-[#0A2540] font-extrabold px-6 py-3.5 rounded-xl shadow-lg flex items-center gap-2.5 transition-all text-sm sm:text-base"
              >
                <MessageSquare className="w-5 h-5" />
                <span>{isAr ? 'ابدأ المحادثة الآن' : 'Start Chat Now'}</span>
                {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <button
                onClick={() => onNavigate('library')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-6 py-3.5 rounded-xl backdrop-blur-sm flex items-center gap-2.5 transition-all text-sm sm:text-base"
              >
                <BookOpen className="w-5 h-5 text-[#38BDF8]" />
                <span>{isAr ? 'استكشف التيسيرات الضريبية' : 'Explore Tax Facilitations'}</span>
              </button>

              <button
                onClick={() => onNavigate('eligibility')}
                className="bg-[#06182B]/70 hover:bg-[#06182B] text-[#38BDF8] border border-[#38BDF8]/40 font-semibold px-5 py-3.5 rounded-xl flex items-center gap-2 transition-all text-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? 'اختبر أهليتك للتيسيرات' : 'Check Eligibility'}</span>
              </button>
            </div>
          </div>

          {/* بطاقة الأسئلة السريعة التفاعلية داخل البطل */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/15">
              <span className="text-sm font-bold text-[#D4AF37] flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                {isAr ? 'اسأل المساعد الذكي مباشرة:' : 'Ask the Smart Assistant Directly:'}
              </span>
              <span className="text-[11px] bg-[#38BDF8]/20 text-[#38BDF8] px-2 py-0.5 rounded-full">
                {isAr ? 'إجابة فورية' : 'Instant Reply'}
              </span>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {quickSampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => onAskQuestion(q)}
                  className="w-full text-start text-xs sm:text-sm bg-[#0A2540]/70 hover:bg-[#1E6091] text-white/95 px-3.5 py-2.5 rounded-xl border border-white/10 hover:border-[#C5A059] transition-all flex items-center justify-between gap-2 group"
                >
                  <span>{q}</span>
                  {isAr ? (
                    <ChevronLeft className="w-4 h-4 text-[#D4AF37] shrink-0 group-hover:-translate-x-1 transition-transform" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#D4AF37] shrink-0 group-hover:translate-x-1 transition-transform" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* شريط المسارين (الممولين والمستثمرين vs موظفي مصلحة الضرائب) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-[#1E6091] transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-[#0A2540] text-[#38BDF8] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E6091]">
                {isAr ? 'المسار الأول • الخدمة الذاتية' : 'Track 1 • Self-Service'}
              </span>
              <h3 className="font-bold text-lg text-[#0A2540]">
                {isAr ? 'مسار الممولين والمستثمرين' : 'Taxpayers & Investors Track'}
              </h3>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            {isAr
              ? 'يخدم الممولين والمستثمرين وأصحاب المنشآت على مدار 24 ساعة عبر نافذة المحادثة الذكية، لتبسيط التشريعات، وتحديد المستندات المطلوبة، واختبار الأهلية للاستفادة من التيسيرات الضريبية دون الحاجة للانتظار.'
              : 'Serves taxpayers, investors, and business owners 24/7 via the smart chat window to simplify legislation, identify required documents, and check eligibility for tax facilitations.'}
          </p>
          <button
            onClick={() => onNavigate('assistant')}
            className="text-xs font-bold text-[#1E6091] hover:text-[#0A2540] flex items-center gap-1.5"
          >
            <span>{isAr ? 'افتح نافذة المحادثة الذكية' : 'Open Smart Chat Window'}</span>
            {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-[#C5A059] transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-[#C5A059]/20 text-[#0A2540] border border-[#C5A059] flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-[#A37E35]" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#A37E35]">
                {isAr ? 'المسار الثاني • مساندة المختصين' : 'Track 2 • Specialist Support'}
              </span>
              <h3 className="font-bold text-lg text-[#0A2540]">
                {isAr ? 'المسار الداخلي لموظفي الإدارة العامة لخدمات المستثمرين' : 'Internal Track for ETA Investor Services Officers'}
              </h3>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            {isAr
              ? 'أداة بحث سريعة وموثقة لمختصي مصلحة الضرائب المصرية أثناء المقابلات الشخصية والرد على استفسارات المستثمرين، تعرض السند القانوني، ونقاط التحقق السريعة، وإمكانية نسخ الرد الرسمي فوراً.'
              : 'A rapid, verified reference tool for ETA specialists during investor meetings, displaying legal citations, verification checklists, and one-click official response copying.'}
          </p>
          <button
            onClick={() => onNavigate('library')}
            className="text-xs font-bold text-[#A37E35] hover:text-[#0A2540] flex items-center gap-1.5"
          >
            <span>{isAr ? 'استعرض قاعدة التشريعات والتيسيرات' : 'Browse Legislation & Facilitations Base'}</span>
            {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </section>

      {/* أبرز خدمات المنصة */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-xl font-extrabold text-[#0A2540]">
              {isAr ? 'أبرز الخدمات والأدوات الذكية المتاحة' : 'Featured Smart Services & Tools'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'منظومة متكاملة تجمع بين الذكاء الاصطناعي وقواعد البيانات الرسمية المحدثة'
                : 'An integrated ecosystem combining AI with up-to-date official tax databases'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicesCards.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                onClick={() => onNavigate(srv.id)}
                className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${srv.color} text-white flex items-center justify-center mb-4 shadow-md`}>
                    <Icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h4 className="font-bold text-base text-[#0A2540] group-hover:text-[#1E6091] transition-colors mb-2">
                    {isAr ? srv.titleAr : srv.titleEn}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {isAr ? srv.descAr : srv.descEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1E6091]">
                  <span>{isAr ? 'الدخول للخدمة' : 'Access Service'}</span>
                  {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* أكثر الأسئلة تكراراً + تنبيه حوكمة البيانات */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-base text-[#0A2540] flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#1E6091]" />
              <span>{isAr ? 'أكثر استفسارات الممولين والمستثمرين تكراراً' : 'Most Frequent Taxpayer & Investor Inquiries'}</span>
            </h3>
            <span className="text-xs text-slate-400">{isAr ? 'تحديث مباشر' : 'Live Metrics'}</span>
          </div>

          <div className="space-y-3">
            {topQuestions.slice(0, 4).map((item, idx) => (
              <div
                key={idx}
                onClick={() => onAskQuestion(isAr ? item.qAr : item.qEn)}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#0A2540] text-[#D4AF37] text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#0A2540]">
                    {isAr ? item.qAr : item.qEn}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#1E6091] bg-white px-2.5 py-1 rounded-lg border border-slate-200 shrink-0">
                  {item.count} {isAr ? 'استفسار' : 'queries'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-br from-[#0A2540] to-[#13385C] text-white rounded-2xl p-6 shadow-md border border-[#C5A059]/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-[#D4AF37] mb-3">
              <ShieldCheck className="w-6 h-6" />
              <h3 className="font-bold text-base">
                {isAr ? 'ميثاق الأمان وحماية البيانات الضريبية' : 'Security & Tax Data Protection Charter'}
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs text-white/85 leading-relaxed">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? 'الالتزام الكامل بأحكام قانون حماية البيانات الشخصية رقم 151 لسنة 2020 وسرية البيانات الضريبية.'
                    : 'Full compliance with Personal Data Protection Law No. 151 of 2020 and tax confidentiality.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? 'عدم طلب أو معالجة الرقم القومي أو رقم التسجيل الضريبي للممول أثناء المحادثة.'
                    : 'No National ID or Tax Registration Number is requested or processed during chat.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? 'كافة الإجابات مستندة إلى مصادر رسمية ومحدثة مع ذكر المرجع وتاريخ السريان وإيضاح طبيعتها الاسترشادية.'
                    : 'All responses cite official sources, validity dates, and clear advisory disclaimers.'}
                </span>
              </li>
            </ul>
          </div>

          <button
            onClick={onOpenPrivacy}
            className="mt-5 w-full bg-white/10 hover:bg-white/20 text-[#D4AF37] border border-[#C5A059]/40 py-2.5 rounded-xl text-xs font-bold transition-colors"
          >
            {isAr ? 'الاطلاع على سياسة الخصوصية الكاملة' : 'Read Full Privacy Policy'}
          </button>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// القسم 2: المساعد الذكي التفاعلي (AssistantSection)
// ============================================================================
function AssistantSection({
  isAr,
  userTrack,
  messages,
  inputQuery,
  setInputQuery,
  isTyping,
  isListening,
  attachedFile,
  setAttachedFile,
  privacyWarning,
  copiedMsgId,
  setCopiedMsgId,
  onSend,
  onVoiceToggle,
  onFileUpload,
  onEscalate,
  showToast
}) {
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleCopyText = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedMsgId(id);
    showToast(isAr ? 'تم نسخ الرد الرسمي بنجاح' : 'Official response copied');
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const presetPrompts = isAr
    ? [
        'ما المقصود بالتيسيرات الضريبية؟',
        'كيف أستفيد من النظام المبسط للمشروعات الصغيرة؟',
        'ما خطوات تسوية المنازعات الضريبية؟',
        'ما المستندات المطلوبة لفتح ملف ضريبي؟',
        'ما مواعيد تقديم الإقرارات الضريبية؟'
      ]
    : [
        'What is the Tax Facilitation Package?',
        'How to benefit from the MSME simplified tax regime?',
        'Steps for tax dispute settlement?',
        'Documents needed to open a tax file?',
        'Annual tax return filing deadlines?'
      ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* الشريط الجانبي للمساعد (الأسئلة المقترحة + الضوابط + الإحالة للمختص) */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <h3 className="font-bold text-sm text-[#0A2540] flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>{isAr ? 'استفسارات شائعة سريعة' : 'Quick Sample Queries'}</span>
          </h3>
          <div className="space-y-2">
            {presetPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onSend(prompt)}
                className="w-full text-start text-xs bg-slate-50 hover:bg-[#0A2540] text-slate-700 hover:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* بطاقة الإحالة إلى موظف مختص */}
        <div className="bg-gradient-to-br from-[#0A2540] to-[#1E6091] text-white rounded-2xl p-5 shadow-md border border-[#C5A059]/40">
          <h4 className="font-bold text-sm text-[#D4AF37] flex items-center gap-2 mb-2">
            <UserCheck className="w-4 h-4" />
            <span>{isAr ? 'هل تحتاج إلى مساعدة مختص بشري؟' : 'Need a Human Tax Specialist?'}</span>
          </h4>
          <p className="text-xs text-white/80 leading-relaxed mb-4">
            {isAr
              ? 'في حال كانت حالتك الضريبية خاصة أو تتطلب فحصاً متخصصاً، يمكنك إحالة ملخص محادثتك مباشرة إلى موظفي الإدارة العامة لخدمات المستثمرين.'
              : 'If your tax case requires specialized review, escalate your conversation summary directly to the General Directorate of Investor Services.'}
          </p>
          <button
            onClick={onEscalate}
            className="w-full bg-[#C5A059] hover:bg-[#D4AF37] text-[#0A2540] font-bold text-xs py-2.5 rounded-xl shadow transition-colors flex items-center justify-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>{isAr ? 'إحالة لموظف مختص مع ملخص المحادثة' : 'Escalate with Chat Summary'}</span>
          </button>
        </div>

        {/* تنبيه الخصوصية */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 space-y-1.5">
          <div className="font-bold flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>{isAr ? 'حماية البيانات (قانون 151 لسنة 2020)' : 'Data Protection (Law 151/2020)'}</span>
          </div>
          <p className="leading-relaxed text-amber-800">
            {isAr
              ? 'يُرجى عدم إدخال الرقم القومي أو رقم التسجيل الضريبي. يقبل المساعد الاستفسارات النصية، والصوتية، والمستندات النصية/الممسوحة ضوئياً.'
              : 'Do not enter National IDs or Tax Registration Numbers. The assistant supports text, voice, and text/scanned document queries.'}
          </p>
        </div>
      </aside>

      {/* نافذة المحادثة الرئيسية */}
      <div className="lg:col-span-8 bg-white rounded-2xl shadow-md border border-slate-200 flex flex-col h-[680px] overflow-hidden">
        {/* رأس نافذة المحادثة */}
        <div className="bg-[#0A2540] text-white px-5 py-3.5 flex items-center justify-between border-b border-[#C5A059]/30">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1E6091] border border-[#D4AF37] flex items-center justify-center">
              <Scale className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="font-bold text-sm">
                {userTrack === 'internal'
                  ? (isAr ? 'المساعد الذكي للموظفين (الإدارة العامة لخدمات المستثمرين)' : 'Internal Specialist AI Assistant')
                  : (isAr ? 'المساعد الذكي للتيسيرات الضريبية' : 'Smart Tax Facilitation Assistant')}
              </h3>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {isAr ? 'متصل بقاعدة المعرفة الرسمية لمصلحة الضرائب المصرية' : 'Connected to Official ETA Knowledge Base'}
              </span>
            </div>
          </div>

          <span className="text-[11px] bg-white/10 px-2.5 py-1 rounded-lg text-[#D4AF37] font-semibold">
            {isAr ? 'عربي / عامية / EN' : 'AR / EN Supported'}
          </span>
        </div>

        {/* منطقة عرض الرسائل */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F8FAFC]">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl p-4 shadow-sm text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#0A2540] text-white rounded-ee-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-es-none'
                  }`}
                >
                  {msg.attachmentName && (
                    <div className="mb-2 inline-flex items-center gap-1.5 bg-white/15 px-2.5 py-1 rounded-lg text-xs text-[#D4AF37]">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{msg.attachmentName}</span>
                    </div>
                  )}

                  {/* عرض النص منسقاً بفقرات واضحة */}
                  <div className="whitespace-pre-line space-y-1.5">
                    {msg.text}
                  </div>

                  {/* أدوات إضافية في رد المساعد (نسخ الرد للموظف أو إحالة للمختص) */}
                  {!isUser && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="text-xs text-slate-500 hover:text-[#1E6091] flex items-center gap-1 font-medium"
                      >
                        {copiedMsgId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isAr ? (copiedMsgId === msg.id ? 'تم النسخ' : 'نسخ الإجابة') : (copiedMsgId === msg.id ? 'Copied' : 'Copy Reply')}</span>
                      </button>

                      {msg.isUncovered && (
                        <button
                          onClick={onEscalate}
                          className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إحالة الاستفسار لموظف مختص' : 'Escalate to Specialist'}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* اقتراح 3 أسئلة متابعة ذكية بعد كل إجابة */}
                {!isUser && msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2 max-w-[90%]">
                    {msg.suggestions.map((sug, i) => (
                      <button
                        key={i}
                        onClick={() => onSend(sug)}
                        className="text-xs bg-blue-50 hover:bg-[#1E6091] text-[#1E6091] hover:text-white border border-blue-200 px-3 py-1.5 rounded-full transition-colors font-medium"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 px-4 py-3 rounded-2xl w-fit shadow-sm">
              <RefreshCw className="w-4 h-4 animate-spin text-[#1E6091]" />
              <span>
                {isAr
                  ? 'جاري البحث في قاعدة المعرفة الرسمية وصياغة الإجابة...'
                  : 'Searching official knowledge base & drafting response...'}
              </span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* شريط التنبيهات أو الملف المرفق قبل الإرسال */}
        {privacyWarning && (
          <div className="bg-red-50 border-t border-red-200 px-4 py-2 text-xs text-red-700 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              {isAr
                ? 'تنبيه أمان: تم اكتشاف رقم يشبه الرقم القومي أو رقم التسجيل الضريبي. يرجى حذفه قبل الإرسال.'
                : 'Security Alert: A number resembling a National ID or Tax ID was detected. Please remove it.'}
            </span>
          </div>
        )}

        {attachedFile && (
          <div className="bg-blue-50 border-t border-blue-200 px-4 py-2 text-xs text-[#0A2540] flex items-center justify-between">
            <div className="flex items-center gap-2 font-medium">
              <FileText className="w-4 h-4 text-[#1E6091]" />
              <span>{isAr ? `مرفق جاهز للتحليل: ${attachedFile.name}` : `Attached for analysis: ${attachedFile.name}`}</span>
            </div>
            <button onClick={() => setAttachedFile(null)} className="text-slate-500 hover:text-red-600">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* شريط الإدخال متعدد الوسائط (نص + صوت + ملف/مستند ممسوح ضوئياً) */}
        <div className="p-3.5 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSend();
            }}
            className="flex items-center gap-2"
          >
            {/* زر رفع ملف نصي أو صورة مستند */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.csv,.pdf,image/*"
              onChange={onFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title={isAr ? 'إرفاق ملف نصي أو مستند ممسوح ضوئياً' : 'Attach text file or scanned document'}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shrink-0"
            >
              <Paperclip className="w-5 h-5" />
            </button>

            {/* زر الإدخال الصوتي */}
            <button
              type="button"
              onClick={onVoiceToggle}
              title={isAr ? 'تحدث بسؤالك صوتياً' : 'Speak your question'}
              className={`p-2.5 rounded-xl transition-colors shrink-0 ${
                isListening
                  ? 'bg-red-600 text-white animate-pulse'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* حقل النص */}
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'اكتب استفسارك الضريبي هنا (بالعربية الفصحى أو العامية المصرية)...'
                  : 'Type your tax inquiry here in English...'
              }
              className="flex-1 bg-slate-50 border border-slate-300 focus:border-[#1E6091] focus:bg-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
            />

            {/* زر الإرسال */}
            <button
              type="submit"
              disabled={isTyping || (!inputQuery.trim() && !attachedFile)}
              className="bg-[#0A2540] hover:bg-[#1E6091] disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors shrink-0"
            >
              <span className="hidden sm:inline">{isAr ? 'إرسال' : 'Send'}</span>
              <Send className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// القسم 3: مكتبة التيسيرات الضريبية (LibrarySection)
// ============================================================================
function LibrarySection({ isAr, facilitations, onAskAssistant }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState(facilitations[0]?.id || null);

  const categories = [
    { id: 'all', labelAr: 'جميع التيسيرات', labelEn: 'All Facilitations' },
    { id: 'individuals', labelAr: 'الأفراد والممولين', labelEn: 'Individuals & Freelancers' },
    { id: 'sme', labelAr: 'المشروعات الصغيرة والمتوسطة', labelEn: 'MSMEs' },
    { id: 'investors', labelAr: 'الشركات والمستثمرين', labelEn: 'Companies & Investors' },
    { id: 'startups', labelAr: 'المنشآت الجديدة', labelEn: 'New Enterprises' },
    { id: 'filing', labelAr: 'التسجيل والإقرارات', labelEn: 'Registration & Filing' },
    { id: 'disputes', labelAr: 'التسويات والمنازعات', labelEn: 'Dispute Settlement' }
  ];

  const filtered = useMemo(() => {
    return facilitations.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const text = `${item.titleAr} ${item.titleEn} ${item.summaryAr} ${item.summaryEn} ${item.referenceAr}`.toLowerCase();
      const matchSearch = !searchTerm.trim() || text.includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [facilitations, selectedCategory, searchTerm]);

  return (
    <div className="space-y-6">
      {/* عنوان القسم وشريط البحث */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2540]">
              {isAr ? 'مكتبة التيسيرات والحوافز الضريبية' : 'Tax Facilitations & Incentives Library'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {isAr
                ? 'استعرض التيسيرات المتاحة، وشروط الاستفادة، والمستندات المطلوبة، وخطوات التقديم الموثقة رسمياً'
                : 'Explore available facilitations, eligibility conditions, required documents, and official application steps'}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className={`w-4 h-4 text-slate-400 absolute top-3.5 ${isAr ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isAr ? 'ابحث في التيسيرات أو القوانين...' : 'Search facilitations or laws...'}
              className={`w-full bg-slate-50 border border-slate-300 rounded-xl py-2.5 text-sm outline-none focus:border-[#1E6091] ${
                isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
          </div>
        </div>

        {/* أزرار التصنيف */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#0A2540] text-[#D4AF37] shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isAr ? cat.labelAr : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* قائمة البطاقات */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center text-slate-500 border border-slate-200">
            {isAr ? 'لا توجد تيسيرات مطابقة لبحثك الحالي.' : 'No facilitations match your current search.'}
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all"
              >
                <div
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="p-5 sm:p-6 cursor-pointer hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          item.status === 'active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.status === 'active'
                          ? (isAr ? 'ساري حالياً' : 'Currently Active')
                          : (isAr ? 'ساري بمهلة محددة' : 'Active (Time-Bound)')}
                      </span>
                      <span className="text-xs text-slate-400">{item.effectiveDate}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-[#0A2540]">
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isAr ? item.summaryAr : item.summaryEn}
                    </p>
                  </div>

                  <button className="self-start sm:self-center shrink-0 bg-[#1E6091]/10 text-[#1E6091] font-bold text-xs px-4 py-2 rounded-xl">
                    {isOpen ? (isAr ? 'إخفاء التفاصيل' : 'Hide Details') : (isAr ? 'عرض الشروط والخطوات' : 'View Conditions & Steps')}
                  </button>
                </div>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* شروط الاستفادة */}
                      <div className="bg-white p-4 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-xs text-[#0A2540] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>{isAr ? 'شروط الاستفادة' : 'Eligibility Conditions'}</span>
                        </h4>
                        <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                          {(isAr ? item.conditionsAr : item.conditionsEn).map((c, idx) => (
                            <li key={idx}>• {c}</li>
                          ))}
                        </ul>
                      </div>

                      {/* المستندات المطلوبة */}
                      <div className="bg-white p-4 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-xs text-[#0A2540] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-[#1E6091]" />
                          <span>{isAr ? 'المستندات المطلوبة' : 'Required Documents'}</span>
                        </h4>
                        <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                          {(isAr ? item.documentsAr : item.documentsEn).map((d, idx) => (
                            <li key={idx}>• {d}</li>
                          ))}
                        </ul>
                      </div>

                      {/* خطوات التقديم */}
                      <div className="bg-white p-4 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-xs text-[#0A2540] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-[#C5A059]" />
                          <span>{isAr ? 'خطوات التقديم' : 'Application Steps'}</span>
                        </h4>
                        <ol className="space-y-2 text-xs text-slate-700 leading-relaxed">
                          {(isAr ? item.stepsAr : item.stepsEn).map((s, idx) => (
                            <li key={idx}>{idx + 1}. {s}</li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* المرجع الرسمي والتنبيه */}
                    <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1 text-xs">
                        <div className="font-bold text-[#0A2540]">
                          {isAr ? 'المرجع الرسمي:' : 'Official Reference:'}{' '}
                          <span className="font-normal text-slate-700">{isAr ? item.referenceAr : item.referenceEn}</span>
                        </div>
                        <div className="text-amber-800 font-medium">
                          {isAr ? item.deadlineNoteAr : item.deadlineNoteEn}
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          onAskAssistant(
                            isAr
                              ? `أريد تفاصيل أكثر وكيفية الاستفادة من: ${item.titleAr}`
                              : `I want more details and how to apply for: ${item.titleEn}`
                          )
                        }
                        className="shrink-0 bg-[#0A2540] hover:bg-[#1E6091] text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors"
                      >
                        <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                        <span>{isAr ? 'اسأل المساعد الذكي عن هذا التيسير' : 'Ask AI About This Facilitation'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// ============================================================================
// القسم 4: دليل الإجراءات الضريبية (ProceduresSection)
// ============================================================================
function ProceduresSection({ isAr, procedures, onAskAssistant }) {
  const [selectedProc, setSelectedProc] = useState(procedures[0]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2540]">
          {isAr ? 'دليل الإجراءات الضريبية خطوة بخطوة' : 'Step-by-Step Tax Procedures Guide'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {isAr
            ? 'أدلة إرشادية عملية للتسجيل الضريبي، وتقديم الإقرارات، والتعامل مع المنظومة الإلكترونية لمصلحة الضرائب المصرية'
            : 'Practical step-by-step guides for tax registration, e-filing, and operating ETA electronic portals'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-2.5">
          {procedures.map((proc, idx) => {
            const active = selectedProc.id === proc.id;
            return (
              <button
                key={proc.id}
                onClick={() => setSelectedProc(proc)}
                className={`w-full text-start p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                  active
                    ? 'bg-[#0A2540] text-white border-[#C5A059] shadow-md'
                    : 'bg-white text-[#0A2540] border-slate-200 hover:border-[#1E6091]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                    active ? 'bg-[#C5A059] text-[#0A2540]' : 'bg-slate-100 text-[#1E6091]'
                  }`}
                >
                  {idx + 1}
                </span>
                <div>
                  <div className="font-bold text-sm">{isAr ? proc.titleAr : proc.titleEn}</div>
                  <div className={`text-[11px] mt-0.5 ${active ? 'text-[#38BDF8]' : 'text-slate-400'}`}>
                    {isAr ? proc.durationAr : proc.durationEn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0A2540]">
                {isAr ? selectedProc.titleAr : selectedProc.titleEn}
              </h3>
              <p className="text-xs text-[#1E6091] font-semibold mt-1 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{isAr ? `الإطار الزمني: ${selectedProc.durationAr}` : `Timeframe: ${selectedProc.durationEn}`}</span>
              </p>
            </div>

            <button
              onClick={() =>
                onAskAssistant(
                  isAr
                    ? `اشرح لي بالتفصيل إجراءات: ${selectedProc.titleAr}`
                    : `Explain in detail the procedures for: ${selectedProc.titleEn}`
                )
              }
              className="bg-[#1E6091] hover:bg-[#0A2540] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>{isAr ? 'استفسر من المساعد الذكي' : 'Ask AI Assistant'}</span>
            </button>
          </div>

          <div className="space-y-4">
            {(isAr ? selectedProc.stepsAr : selectedProc.stepsEn).map((step, index) => (
              <div key={index} className="flex items-start gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <div className="w-8 h-8 rounded-full bg-[#0A2540] text-[#D4AF37] font-extrabold text-sm flex items-center justify-center shrink-0">
                  {index + 1}
                </div>
                <div className="pt-1 text-sm text-slate-800 leading-relaxed font-medium">
                  {step}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-100 rounded-xl p-3.5 text-xs text-slate-600 flex items-center justify-between">
            <span>
              <strong>{isAr ? 'السند القانوني:' : 'Legal Basis:'}</strong> {selectedProc.ref}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// القسم 5: اختبار الأهلية التفاعلي (EligibilitySection)
// ============================================================================
function EligibilitySection({ isAr, facilitations, onAskAssistant, onNavigate }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    activity: '',
    entityType: '',
    turnover: '',
    regStatus: '',
    goal: ''
  });
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      key: 'activity',
      titleAr: '1. ما هي طبيعة نشاطك الاقتصادي؟',
      titleEn: '1. What is the nature of your economic activity?',
      options: [
        { val: 'commercial', labelAr: 'نشاط تجاري أو خدمي', labelEn: 'Commercial or Service Activity' },
        { val: 'industrial', labelAr: 'نشاط صناعي أو تصديري', labelEn: 'Industrial or Export Activity' },
        { val: 'freelance', labelAr: 'مهن حرة / استشارات / عمل حر', labelEn: 'Freelancing / Professional Services' },
        { val: 'tech', labelAr: 'ريادة أعمال / مشروعات ناشئة', labelEn: 'Entrepreneurship / Startups' }
      ]
    },
    {
      key: 'entityType',
      titleAr: '2. ما هو الشكل القانوني للمنشأة؟',
      titleEn: '2. What is the legal structure of your enterprise?',
      options: [
        { val: 'individual', labelAr: 'منشأة فردية / شخص طبيعي', labelEn: 'Sole Proprietorship / Individual' },
        { val: 'sme_corp', labelAr: 'شركة أشخاص أو ذات مسؤولية محدودة (صغيرة/متوسطة)', labelEn: 'Partnership or LLC (MSME)' },
        { val: 'joint_stock', labelAr: 'شركة مساهمة أو استثمار أجنبي', labelEn: 'Joint Stock or Foreign Investment Co.' },
        { val: 'informal', labelAr: 'نشاط قائم غير مسجل ضريبياً بعد', labelEn: 'Existing Unregistered Business' }
      ]
    },
    {
      key: 'turnover',
      titleAr: '3. ما هو تقدير حجم الأعمال / الإيرادات السنوية؟',
      titleEn: '3. What is your estimated annual turnover/revenue?',
      options: [
        { val: 'micro', labelAr: 'أقل من مليون جنيه سنوياً (متناهي الصغر)', labelEn: 'Under 1M EGP/year (Micro)' },
        { val: 'small', labelAr: 'من مليون إلى أقل من 50 مليون جنيه (صغير)', labelEn: '1M to under 50M EGP (Small)' },
        { val: 'medium', labelAr: 'من 50 مليون إلى 200 مليون جنيه (متوسط)', labelEn: '50M to 200M EGP (Medium)' },
        { val: 'large', labelAr: 'أكثر من 200 مليون جنيه سنوياً', labelEn: 'Over 200M EGP/year' }
      ]
    },
    {
      key: 'regStatus',
      titleAr: '4. ما هي حالة التسجيل الضريبي الحالية؟',
      titleEn: '4. What is your current tax registration status?',
      options: [
        { val: 'unregistered', labelAr: 'غير مسجل وأرغب في فتح ملف ضريبي جديد', labelEn: 'Unregistered & wish to open a new file' },
        { val: 'registered_compliant', labelAr: 'مسجل ضريبياً وملتزم بالإقرارات', labelEn: 'Registered & compliant with filings' },
        { val: 'registered_dispute', labelAr: 'مسجل ضريبياً ولدي منازعات أو ملفات معلقة', labelEn: 'Registered with pending disputes/files' }
      ]
    },
    {
      key: 'goal',
      titleAr: '5. ما هي الخدمة أو التيسير الأساسي الذي تبحث عنه؟',
      titleEn: '5. What is the primary service or facilitation you seek?',
      options: [
        { val: 'simplified_tax', labelAr: 'الاستفادة من المعاملة الضريبية المبسطة', labelEn: 'Benefiting from Simplified Tax Treatment' },
        { val: 'settle_dispute', labelAr: 'تسوية المنازعات وإنهاء الملفات القديمة', labelEn: 'Dispute Settlement & Legacy File Closure' },
        { val: 'einvoice', labelAr: 'الانضمام لمنظومة الفاتورة أو الإيصال الإلكتروني', labelEn: 'Joining E-Invoice or E-Receipt Systems' },
        { val: 'export_refund', labelAr: 'رد ضريبة القيمة المضافة وحوافز الاستثمار', labelEn: 'VAT Refund & Investment Incentives' }
      ]
    }
  ];

  // استنتاج التيسيرات المناسبة بناءً على إجابات المستخدم
  const recommendedFacilitations = useMemo(() => {
    const recs = [];
    if (['micro', 'small', 'medium'].includes(answers.turnover) || answers.goal === 'simplified_tax') {
      const f = facilitations.find(x => x.id === 'fac-1');
      if (f) recs.push(f);
    }
    if (answers.regStatus === 'registered_dispute' || answers.goal === 'settle_dispute') {
      const f = facilitations.find(x => x.id === 'fac-2');
      if (f) recs.push(f);
    }
    if (answers.regStatus === 'unregistered' || answers.entityType === 'informal') {
      const f = facilitations.find(x => x.id === 'fac-3');
      if (f) recs.push(f);
    }
    if (answers.goal === 'einvoice') {
      const f = facilitations.find(x => x.id === 'fac-4');
      if (f) recs.push(f);
    }
    if (answers.activity === 'industrial' || answers.goal === 'export_refund' || answers.entityType === 'joint_stock') {
      const f = facilitations.find(x => x.id === 'fac-5');
      if (f) recs.push(f);
    }
    if (answers.entityType === 'individual' || answers.activity === 'freelance') {
      const f = facilitations.find(x => x.id === 'fac-6');
      if (f) recs.push(f);
    }
    return recs.length > 0 ? recs : [facilitations[0], facilitations[2]];
  }, [answers, facilitations]);

  const currentQ = questions[step];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2540]">
          {isAr ? 'أداة اختبار الأهلية للاستفادة من التيسيرات الضريبية' : 'Tax Facilitation Eligibility Checker'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {isAr
            ? 'أجب على الأسئلة التفاعلية التالية لتحديد التيسيرات الضريبية الأنسب لحالتك والإجراءات المقترحة'
            : 'Answer the following interactive questions to identify suitable tax facilitations and recommended steps'}
        </p>
      </div>

      {!showResult ? (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6">
          {/* شريط التقدم */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#1E6091]">
              <span>{isAr ? `الخطوة ${step + 1} من ${questions.length}` : `Step ${step + 1} of ${questions.length}`}</span>
              <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#1E6091] to-[#C5A059] transition-all duration-300"
                style={{ width: `${((step + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h3 className="text-lg font-extrabold text-[#0A2540]">
            {isAr ? currentQ.titleAr : currentQ.titleEn}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQ.options.map((opt) => {
              const selected = answers[currentQ.key] === opt.val;
              return (
                <button
                  key={opt.val}
                  onClick={() => setAnswers(prev => ({ ...prev, [currentQ.key]: opt.val }))}
                  className={`p-4 rounded-xl border-2 text-start transition-all flex items-center justify-between ${
                    selected
                      ? 'border-[#0A2540] bg-[#0A2540] text-white shadow-md'
                      : 'border-slate-200 bg-slate-50 hover:border-[#1E6091] text-slate-800'
                  }`}
                >
                  <span className="text-sm font-semibold">{isAr ? opt.labelAr : opt.labelEn}</span>
                  {selected && <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              disabled={step === 0}
              onClick={() => setStep(s => s - 1)}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 disabled:opacity-40 hover:bg-slate-50"
            >
              {isAr ? 'السابق' : 'Previous'}
            </button>

            {step < questions.length - 1 ? (
              <button
                disabled={!answers[currentQ.key]}
                onClick={() => setStep(s => s + 1)}
                className="px-6 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#1E6091] disabled:opacity-40 text-white text-xs font-bold transition-colors"
              >
                {isAr ? 'التالي' : 'Next'}
              </button>
            ) : (
              <button
                disabled={!answers[currentQ.key]}
                onClick={() => setShowResult(true)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C5A059] to-[#D4AF37] disabled:opacity-40 text-[#0A2540] text-xs font-extrabold shadow"
              >
                {isAr ? 'عرض التيسيرات المقترحة' : 'Show Recommended Facilitations'}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* تنبيه إلزامي بأن النتيجة استرشادية */}
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>{isAr ? 'تنبيه إرشادي هام:' : 'Important Advisory Notice:'}</strong>{' '}
              {isAr
                ? 'النتائج والإجراءات المعروضة أدناه هي نتائج استرشادية مبنية على إجاباتك لتسهيل الوصول للمعلومة، ولا تُعد قراراً رسمياً أو إقراراً بأحقية الاستفادة إلا بعد مراجعة المستندات لدى مصلحة الضرائب المصرية.'
                : 'The results below are purely advisory based on your responses and do not constitute an official ruling or entitlement approval until verified by the Egyptian Tax Authority.'}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <h3 className="font-extrabold text-lg text-[#0A2540]">
                {isAr ? 'التيسيرات الضريبية المقترحة لحالتك:' : 'Recommended Tax Facilitations for Your Profile:'}
              </h3>
              <button
                onClick={() => {
                  setShowResult(false);
                  setStep(0);
                }}
                className="text-xs font-bold text-[#1E6091] hover:underline"
              >
                {isAr ? 'إعادة الاختبار' : 'Retake Assessment'}
              </button>
            </div>

            <div className="space-y-4">
              {recommendedFacilitations.map((rec) => (
                <div key={rec.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <h4 className="font-bold text-base text-[#0A2540]">{isAr ? rec.titleAr : rec.titleEn}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? rec.summaryAr : rec.summaryEn}</p>
                  <div className="text-xs text-[#1E6091] font-semibold">
                    {isAr ? `المرجع: ${rec.referenceAr}` : `Reference: ${rec.referenceEn}`}
                  </div>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <button
                      onClick={() =>
                        onAskAssistant(
                          isAr
                            ? `بناءً على اختبار الأهلية، أريد خطوات التقديم والمستندات المطلوبة لـ: ${rec.titleAr}`
                            : `Based on the eligibility check, what are the application steps and documents for: ${rec.titleEn}`
                        )
                      }
                      className="bg-[#0A2540] hover:bg-[#1E6091] text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{isAr ? 'ناقش هذه النتيجة مع المساعد الذكي' : 'Discuss with AI Assistant'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// القسم 6: الأسئلة الشائعة (FaqSection)
// ============================================================================
function FaqSection({ isAr, faqs, onAskAssistant }) {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('all');

  const filteredFaqs = faqs.filter((f) => {
    const matchCat = cat === 'all' || f.category === cat;
    const text = `${f.qAr} ${f.qEn} ${f.aAr} ${f.aEn}`.toLowerCase();
    return matchCat && (!search.trim() || text.includes(search.toLowerCase()));
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2540]">
          {isAr ? 'الأسئلة الشائعة حول التيسيرات الضريبية' : 'Frequently Asked Questions (FAQs)'}
        </h2>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className={`w-4 h-4 text-slate-400 absolute top-3.5 ${isAr ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAr ? 'ابحث في الأسئلة الشائعة...' : 'Search FAQs...'}
              className={`w-full bg-slate-50 border border-slate-300 rounded-xl py-2.5 text-sm outline-none focus:border-[#1E6091] ${
                isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
          </div>

          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus:border-[#1E6091]"
          >
            <option value="all">{isAr ? 'جميع التصنيفات' : 'All Categories'}</option>
            <option value="general">{isAr ? 'عام وحزمة التيسيرات' : 'General & Package'}</option>
            <option value="sme">{isAr ? 'المشروعات الصغيرة' : 'MSMEs'}</option>
            <option value="disputes">{isAr ? 'تسوية المنازعات' : 'Dispute Settlement'}</option>
            <option value="filing">{isAr ? 'الإقرارات والتسجيل' : 'Filing & Registration'}</option>
          </select>
        </div>
      </div>

      <div className="space-y-3.5">
        {filteredFaqs.map((faq) => (
          <div key={faq.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-2.5">
            <h3 className="font-bold text-base text-[#0A2540] flex items-start gap-2">
              <HelpCircle className="w-5 h-5 text-[#1E6091] shrink-0 mt-0.5" />
              <span>{isAr ? faq.qAr : faq.qEn}</span>
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed ps-7">
              {isAr ? faq.aAr : faq.aEn}
            </p>
            <div className="ps-7 pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-400">{isAr ? `المرجع: ${faq.refAr}` : `Reference: ${faq.refAr}`}</span>
              <button
                onClick={() => onAskAssistant(isAr ? faq.qAr : faq.qEn)}
                className="text-[#1E6091] font-bold hover:underline"
              >
                {isAr ? 'تعمق أكثر عبر المساعد الذكي ←' : 'Explore further with AI →'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// القسم 7: لوحة تحكم الإدارة والمتابعة (AdminSection)
// ============================================================================
function AdminSection({
  isAr,
  facilitations,
  setFacilitations,
  faqs,
  setFaqs,
  topQuestions,
  escalatedTickets,
  setEscalatedTickets,
  showToast
}) {
  const [adminTab, setAdminTab] = useState('analytics'); // analytics | kb | tickets | faq
  const [newTitleAr, setNewTitleAr] = useState('');
  const [newSummaryAr, setNewSummaryAr] = useState('');
  const [newRefAr, setNewRefAr] = useState('');
  const [newCat, setNewCat] = useState('sme');

  const [newFaqQ, setNewFaqQ] = useState('');
  const [newFaqA, setNewFaqA] = useState('');

  // إضافة قرار أو تيسير ضريبي جديد فوراً لقاعدة المعرفة دون إعادة بناء الحل
  const handleAddFacilitation = (e) => {
    e.preventDefault();
    if (!newTitleAr.trim() || !newSummaryAr.trim()) return;

    const newItem = {
      id: `fac-${Date.now()}`,
      category: newCat,
      status: 'active',
      titleAr: newTitleAr,
      titleEn: newTitleAr,
      summaryAr: newSummaryAr,
      summaryEn: newSummaryAr,
      conditionsAr: ['استيفاء الضوابط المقررة بالقرار الوزاري المحدث.'],
      conditionsEn: ['Meeting criteria set in the updated Ministerial Decree.'],
      documentsAr: ['البطاقة الضريبية السارية وطلب الاستفادة الإلكتروني.'],
      documentsEn: ['Valid Tax Card and electronic application form.'],
      stepsAr: ['التقديم عبر البوابة الإلكترونية لمصلحة الضرائب المصرية.'],
      stepsEn: ['Apply via the Egyptian Tax Authority electronic portal.'],
      referenceAr: newRefAr || 'قرارات وزارة المالية ومصلحة الضرائب المصرية المحدثة',
      referenceEn: newRefAr || 'Updated Ministry of Finance & ETA Decrees',
      effectiveDate: `ساري - أُضيف بتاريخ ${new Date().toLocaleDateString('ar-EG')}`,
      deadlineNoteAr: 'يُرجى الالتزام بالمواعيد المقررة في القرار.',
      deadlineNoteEn: 'Please adhere to deadlines stated in the decree.'
    };

    setFacilitations(prev => [newItem, ...prev]);
    setNewTitleAr('');
    setNewSummaryAr('');
    setNewRefAr('');
    showToast(
      isAr
        ? 'تمت إضافة التيسير الجديد وتحديث قاعدة معرفة المساعد الذكي فوراً!'
        : 'New facilitation added and AI Knowledge Base updated immediately!'
    );
  };

  const handleDeleteFacilitation = (id) => {
    setFacilitations(prev => prev.filter(f => f.id !== id));
    showToast(isAr ? 'تم حذف العنصر من قاعدة المعرفة.' : 'Item removed from knowledge base.');
  };

  const handleAddFaq = (e) => {
    e.preventDefault();
    if (!newFaqQ.trim() || !newFaqA.trim()) return;
    setFaqs(prev => [
      {
        id: `faq-${Date.now()}`,
        category: 'general',
        qAr: newFaqQ,
        qEn: newFaqQ,
        aAr: newFaqA,
        aEn: newFaqA,
        refAr: 'تحديث إدارة المنصة - مصلحة الضرائب المصرية'
      },
      ...prev
    ]);
    setNewFaqQ('');
    setNewFaqA('');
    showToast(isAr ? 'تمت إضافة السؤال الشائع بنجاح' : 'FAQ added successfully');
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#0A2540] text-white rounded-2xl p-6 shadow-md border border-[#C5A059]/40 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-[#D4AF37]" />
            <span>{isAr ? 'لوحة تحكم الإدارة ومتابعة الأداء وتحديث المحتوى' : 'Administration, Analytics & Knowledge Management'}</span>
          </h2>
          <p className="text-xs text-white/75 mt-1">
            {isAr
              ? 'إدارة قاعدة المعرفة الضريبية وتحديث القرارات فوراً دون إعادة بناء الحل، ومتابعة أكثر الأسئلة تكراراً والتذاكر المحالة'
              : 'Manage the tax knowledge base, push live regulatory updates without rebuilding, and track analytics & escalated tickets'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'analytics', labelAr: 'الإحصائيات والأسئلة المتكررة', labelEn: 'Analytics & Top Queries' },
            { id: 'kb', labelAr: 'إدارة التيسيرات والقرارات', labelEn: 'Manage Facilitations' },
            { id: 'tickets', labelAr: `التذاكر المحالة (${escalatedTickets.length})`, labelEn: `Escalated Tickets (${escalatedTickets.length})` },
            { id: 'faq', labelAr: 'إدارة الأسئلة الشائعة', labelEn: 'Manage FAQs' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setAdminTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                adminTab === t.id ? 'bg-[#C5A059] text-[#0A2540]' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {isAr ? t.labelAr : t.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* 1. لوحة الإحصائيات وأكثر الأسئلة تكراراً */}
      {adminTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500">{isAr ? 'إجمالي التفاعلات الذكية' : 'Total AI Interactions'}</span>
              <div className="text-2xl font-extrabold text-[#0A2540] mt-1">18,450</div>
              <span className="text-[11px] text-emerald-600 font-bold">+22% {isAr ? 'هذا الشهر' : 'this month'}</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500">{isAr ? 'نسبة الإجابة الفورية الدقيقة' : 'Instant Resolution Rate'}</span>
              <div className="text-2xl font-extrabold text-[#1E6091] mt-1">94.2%</div>
              <span className="text-[11px] text-slate-400">{isAr ? 'تخفيف الضغط عن 16395' : 'Reduced call center load'}</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500">{isAr ? 'التيسيرات والقرارات المفعلة' : 'Active Facilitations'}</span>
              <div className="text-2xl font-extrabold text-[#C5A059] mt-1">{facilitations.length}</div>
              <span className="text-[11px] text-slate-400">{isAr ? 'محدثة في قاعدة المعرفة' : 'Synced in Knowledge Base'}</span>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs text-slate-500">{isAr ? 'الاستفسارات المحالة للمختصين' : 'Escalated Inquiries'}</span>
              <div className="text-2xl font-extrabold text-amber-600 mt-1">{escalatedTickets.length}</div>
              <span className="text-[11px] text-slate-400">{isAr ? 'مع ملخص تلقائي جاهز' : 'With auto-generated summary'}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-[#0A2540]">
              {isAr ? 'لوحة متابعة أكثر الأسئلة تكراراً' : 'Most Frequent Questions Monitoring Board'}
            </h3>
            <div className="space-y-3">
              {topQuestions.map((q, idx) => {
                const maxCount = topQuestions[0]?.count || 1500;
                const widthPct = Math.min(100, Math.round((q.count / maxCount) * 100));
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-[#0A2540]">{isAr ? q.qAr : q.qEn}</span>
                      <span className="text-[#1E6091]">{q.count} ({q.trend})</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#1E6091] rounded-full" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 2. إضافة وتحديث التيسيرات والقرارات الضريبية */}
      {adminTab === 'kb' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddFacilitation} className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 h-fit">
            <h3 className="font-bold text-base text-[#0A2540] flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#1E6091]" />
              <span>{isAr ? 'إضافة قرار وزاري أو تيسير ضريبي جديد' : 'Add New Decree or Tax Facilitation'}</span>
            </h3>
            <p className="text-xs text-slate-500">
              {isAr
                ? 'ينعكس التحديث فوراً في مكتبة التيسيرات وفي ذاكرة المساعد الذكي دون الحاجة لإعادة بناء المنصة.'
                : 'Updates reflect immediately in the library and AI Assistant context without rebuilding.'}
            </p>

            <div>
              <label className="block text-xs font-bold mb-1">{isAr ? 'عنوان التيسير / القرار:' : 'Title:'}</label>
              <input
                type="text"
                required
                value={newTitleAr}
                onChange={(e) => setNewTitleAr(e.target.value)}
                placeholder={isAr ? 'مثال: تيسيرات سداد الضريبة الإضافية...' : 'e.g., Additional Tax Payment Facilitation...'}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#1E6091]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">{isAr ? 'التصنيف:' : 'Category:'}</label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#1E6091]"
              >
                <option value="sme">{isAr ? 'المشروعات الصغيرة والمتوسطة' : 'MSMEs'}</option>
                <option value="investors">{isAr ? 'الشركات والمستثمرين' : 'Companies & Investors'}</option>
                <option value="individuals">{isAr ? 'الأفراد والممولين' : 'Individuals'}</option>
                <option value="startups">{isAr ? 'المنشآت الجديدة' : 'New Enterprises'}</option>
                <option value="disputes">{isAr ? 'التسويات والمنازعات' : 'Dispute Settlement'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">{isAr ? 'الشرح المبسط والضوابط:' : 'Simplified Summary & Rules:'}</label>
              <textarea
                rows={3}
                required
                value={newSummaryAr}
                onChange={(e) => setNewSummaryAr(e.target.value)}
                placeholder={isAr ? 'اكتب ملخص التيسير وشروطه الموثقة...' : 'Write verified summary and rules...'}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#1E6091]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">{isAr ? 'المرجع القانوني / رقم القرار:' : 'Official Legal Reference:'}</label>
              <input
                type="text"
                value={newRefAr}
                onChange={(e) => setNewRefAr(e.target.value)}
                placeholder={isAr ? 'قرار وزير المالية رقم ... لسنة 2025' : 'Minister of Finance Decree No. ...'}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-[#1E6091]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0A2540] hover:bg-[#1E6091] text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              {isAr ? 'نشر وتحديث قاعدة المعرفة فوراً' : 'Publish & Update Knowledge Base'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {facilitations.map((f) => (
              <div key={f.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-bold text-sm text-[#0A2540]">{isAr ? f.titleAr : f.titleEn}</h4>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{isAr ? f.summaryAr : f.summaryEn}</p>
                  <span className="inline-block text-[11px] text-[#1E6091] mt-1.5 font-medium">{f.referenceAr}</span>
                </div>
                <button
                  onClick={() => handleDeleteFacilitation(f.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg shrink-0"
                  title={isAr ? 'حذف' : 'Delete'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. التذاكر المحالة لموظفي الإدارة العامة لخدمات المستثمرين */}
      {adminTab === 'tickets' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-base text-[#0A2540]">
            {isAr ? 'الاستفسارات المحالة للموظفين المختصين (مع ملخص المحادثة)' : 'Escalated Inquiries to Specialists (With Chat Summary)'}
          </h3>
          <div className="space-y-3">
            {escalatedTickets.map((t) => (
              <div key={t.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-bold text-xs text-[#1E6091]">{t.id}</span>
                  <span className="text-xs text-slate-400">{t.date}</span>
                </div>
                <div className="font-bold text-sm text-[#0A2540]">{t.topicAr}</div>
                <p className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
                  {t.summaryAr}
                </p>
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      setEscalatedTickets(prev => prev.map(x => x.id === t.id ? { ...x, status: 'resolved' } : x));
                      showToast(isAr ? 'تم تحديث حالة التذكرة إلى: تمت المعالجة' : 'Ticket status updated to: Resolved');
                    }}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg ${
                      t.status === 'resolved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-[#0A2540] text-white hover:bg-[#1E6091]'
                    }`}
                  >
                    {t.status === 'resolved'
                      ? (isAr ? '✓ تمت المعالجة والرد' : '✓ Resolved')
                      : (isAr ? 'اعتماد الرد وإغلاق التذكرة' : 'Mark as Resolved')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. إدارة الأسئلة الشائعة */}
      {adminTab === 'faq' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddFaq} className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 h-fit">
            <h3 className="font-bold text-base text-[#0A2540]">
              {isAr ? 'إضافة سؤال شائع جديد' : 'Add New FAQ'}
            </h3>
            <input
              type="text"
              required
              value={newFaqQ}
              onChange={(e) => setNewFaqQ(e.target.value)}
              placeholder={isAr ? 'نص السؤال...' : 'Question text...'}
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm outline-none"
            />
            <textarea
              rows={3}
              required
              value={newFaqA}
              onChange={(e) => setNewFaqA(e.target.value)}
              placeholder={isAr ? 'الإجابة الرسمية المبسطة...' : 'Simplified official answer...'}
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm outline-none"
            />
            <button type="submit" className="w-full bg-[#0A2540] text-white font-bold py-2.5 rounded-xl text-sm">
              {isAr ? 'إضافة للقائمة' : 'Add FAQ'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map(f => (
              <div key={f.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-start justify-between gap-3">
                <div>
                  <div className="font-bold text-sm text-[#0A2540]">{f.qAr}</div>
                  <div className="text-xs text-slate-600 mt-1">{f.aAr}</div>
                </div>
                <button
                  onClick={() => setFaqs(prev => prev.filter(x => x.id !== f.id))}
                  className="text-red-500 p-1.5 hover:bg-red-50 rounded-lg shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// القسم 8: اتصل بنا والدعم الفني (ContactSection)
// ============================================================================
function ContactSection({ isAr, showToast, onOpenPrivacy }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    setName('');
    setEmail('');
    setSubject('');
    setBody('');
    showToast(
      isAr
        ? 'تم إرسال استفسارك بنجاح إلى الإدارة العامة لخدمات المستثمرين بمصلحة الضرائب المصرية.'
        : 'Your inquiry has been submitted to the ETA General Directorate of Investor Services.'
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-[#0A2540] text-white rounded-2xl p-6 shadow-md border border-[#C5A059]/40 space-y-4">
          <h2 className="text-xl font-extrabold text-[#D4AF37]">
            {isAr ? 'قنوات التواصل الرسمية المعتمدة' : 'Official Accredited Contact Channels'}
          </h2>
          <p className="text-xs text-white/80 leading-relaxed">
            {isAr
              ? 'تتيح مصلحة الضرائب المصرية ووزارة المالية قنوات تواصل مباشرة لدعم الممولين والمستثمرين والرد على الاستفسارات الفنية والإجرائية.'
              : 'The Egyptian Tax Authority and Ministry of Finance provide direct channels to support taxpayers and investors.'}
          </p>

          <div className="space-y-3 text-xs">
            <div className="bg-white/10 p-3.5 rounded-xl border border-white/15">
              <div className="font-bold text-[#38BDF8] mb-0.5">
                {isAr ? 'مركز الاتصالات المتكامل (الخط الساخن)' : 'Integrated Call Center (Hotline)'}
              </div>
              <div className="text-base font-extrabold text-white">16395</div>
            </div>

            <div className="bg-white/10 p-3.5 rounded-xl border border-white/15">
              <div className="font-bold text-[#38BDF8] mb-0.5">
                {isAr ? 'الإدارة العامة لخدمات المستثمرين' : 'General Directorate of Investor Services'}
              </div>
              <div className="text-white/90">
                {isAr ? 'مصلحة الضرائب المصرية - وزارة المالية - القاهرة' : 'Egyptian Tax Authority - Ministry of Finance - Cairo'}
              </div>
            </div>

            <div className="bg-white/10 p-3.5 rounded-xl border border-white/15">
              <div className="font-bold text-[#38BDF8] mb-0.5">
                {isAr ? 'البوابة الإلكترونية الرسمية لمصلحة الضرائب' : 'Official ETA Web Portal'}
              </div>
              <div className="text-white/90 font-mono">www.eta.gov.eg</div>
            </div>
          </div>

          <button
            onClick={onOpenPrivacy}
            className="w-full bg-white/10 hover:bg-white/20 text-[#D4AF37] py-2.5 rounded-xl text-xs font-bold transition-colors"
          >
            {isAr ? 'مراجعة سياسة الخصوصية وحماية البيانات' : 'Review Privacy & Data Protection Policy'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h3 className="text-lg font-extrabold text-[#0A2540]">
          {isAr ? 'نموذج إرسال استفسار أو طلب دعم فني' : 'Submit an Inquiry or Technical Support Request'}
        </h3>
        <p className="text-xs text-slate-500">
          {isAr
            ? 'حفاظاً على خصوصيتك وفقاً لقانون 151 لسنة 2020، يرجى عدم كتابة الرقم القومي أو رقم التسجيل الضريبي في هذا النموذج.'
            : 'In compliance with Law 151/2020, please do not include your National ID or Tax Registration Number in this form.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">{isAr ? 'الاسم / صفة المستفسر (اختياري):' : 'Name / Role (Optional):'}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6091]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">{isAr ? 'البريد الإلكتروني للتواصل:' : 'Contact Email:'}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6091]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">{isAr ? 'موضوع الاستفسار:' : 'Inquiry Subject:'}</label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6091]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">{isAr ? 'تفاصيل الاستفسار:' : 'Inquiry Details:'}</label>
          <textarea
            rows={4}
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#1E6091]"
          />
        </div>

        <button
          type="submit"
          className="bg-[#0A2540] hover:bg-[#1E6091] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
        >
          {isAr ? 'إرسال الاستفسار' : 'Submit Inquiry'}
        </button>
      </form>
    </div>
  );
}