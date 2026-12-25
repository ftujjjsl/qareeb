import crypto from "crypto";
import { Category, Procedure, UserProfile } from "./types";

const HASH_KEY_LEN = 64;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, HASH_KEY_LEN).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, HASH_KEY_LEN);
    const keyBuf = Buffer.from(keyHex, "hex");
    if (derived.length !== keyBuf.length) return false;
    return crypto.timingSafeEqual(derived, keyBuf);
  } catch {
    return false;
  }
}

export function getSeedCategories(): Category[] {
  const now = "2026-12-01T10:00:00.000Z";
  return [
    {
      id: "cat-identity",
      slug: "identity-documents",
      name: {
        ar: "الوثائق الشخصية والهوية",
        fr: "Identité et documents personnels",
        en: "Identity & Personal Documents",
      },
      description: {
        ar: "البطاقة الوطنية للتعريف، جواز السفر، التجديد، وإرشادات ضياع الوثائق.",
        fr: "Carte nationale d'identité, passeport, renouvellement et perte de documents.",
        en: "National identity card, passport, renewals, and lost document guidance.",
      },
      icon: "IdCard",
      visible: true,
      sortOrder: 1,
      createdAt: now,
    },
    {
      id: "cat-civil",
      slug: "civil-status",
      name: {
        ar: "الحالة المدنية",
        fr: "État civil",
        en: "Civil Status",
      },
      description: {
        ar: "عقود الازدياد، الدفتر العائلي، وإرشادات وثائق الحالة المدنية.",
        fr: "Actes de naissance, livret de famille et demandes d'état civil.",
        en: "Birth certificates, family records, and civil status requests.",
      },
      icon: "Users",
      visible: true,
      sortOrder: 2,
      createdAt: now,
    },
    {
      id: "cat-education",
      slug: "education",
      name: {
        ar: "التعليم والدراسة",
        fr: "Éducation et études",
        en: "Education",
      },
      description: {
        ar: "التسجيل المدرسي، الشواهد المدرسية، المنح الدراسية، والتوجيه الجامعي.",
        fr: "Inscription scolaire, certificats de scolarité, bourses et université.",
        en: "School registration, student certificates, scholarships, and university.",
      },
      icon: "GraduationCap",
      visible: true,
      sortOrder: 3,
      createdAt: now,
    },
    {
      id: "cat-employment",
      slug: "employment",
      name: {
        ar: "الشغل والوظيفة",
        fr: "Emploi et carrière",
        en: "Employment",
      },
      description: {
        ar: "التسجيل للبحث عن عمل، ملفات الترشح، المباريات العمومية، والموارد المهنية.",
        fr: "Inscription à l'emploi, candidatures, concours publics et orientation.",
        en: "Employment registration, job applications, and public competitions.",
      },
      icon: "Briefcase",
      visible: true,
      sortOrder: 4,
      createdAt: now,
    },
    {
      id: "cat-housing",
      slug: "housing",
      name: {
        ar: "السكن والعقار",
        fr: "Logement et immobilier",
        en: "Housing",
      },
      description: {
        ar: "إرشادات الوثائق العقارية والإجراءات الإدارية المرتبطة بالسكن.",
        fr: "Guidance sur les documents immobiliers et démarches liées au logement.",
        en: "Housing-related administrative information and property documentation.",
      },
      icon: "Home",
      visible: true,
      sortOrder: 5,
      createdAt: now,
    },
    {
      id: "cat-social",
      slug: "social-services",
      name: {
        ar: "الخدمات الاجتماعية",
        fr: "Services sociaux",
        en: "Social Services",
      },
      description: {
        ar: "معلومات حول برامج الحماية الاجتماعية والخدمات العمومية الموجهة للأسر.",
        fr: "Informations sur la protection sociale et les services aux familles.",
        en: "Social assistance information and public protection resources.",
      },
      icon: "HeartHandshake",
      visible: true,
      sortOrder: 6,
      createdAt: now,
    },
    {
      id: "cat-business",
      slug: "business",
      name: {
        ar: "المقاولة والأعمال",
        fr: "Entreprise et entrepreneuriat",
        en: "Business & Entrepreneurship",
      },
      description: {
        ar: "إحداث المقاولة، التسجيل التجاري، وبوابات دعم المقاولين في المغرب.",
        fr: "Création d'entreprise, immatriculation et portails entrepreneuriaux.",
        en: "Starting a business, registration steps, and entrepreneurship portals.",
      },
      icon: "Building2",
      visible: true,
      sortOrder: 7,
      createdAt: now,
    },
    {
      id: "cat-other",
      slug: "other-services",
      name: {
        ar: "خدمات إدارية أخرى",
        fr: "Autres services administratifs",
        en: "Other Administrative Services",
      },
      description: {
        ar: "بوابات عمومية مساعدة ومعلومات عامة حول الإدارة الرقمية بالمغرب.",
        fr: "Portails publics utiles et informations générales sur l'e-administration.",
        en: "Useful public portals and general guidance on digital administration.",
      },
      icon: "FolderOpen",
      visible: true,
      sortOrder: 8,
      createdAt: now,
    },
  ];
}

export function getSeedProcedures(): Procedure[] {
  const created = "2026-12-01T10:00:00.000Z";
  return [
    {
      id: "proc-cnie",
      slug: "national-identity-card-cnie",
      categoryId: "cat-identity",
      title: {
        ar: "إرشادات البطاقة الوطنية للتعريف الإلكترونية (CNIE)",
        fr: "Guide de la Carte Nationale d'Identité Électronique (CNIE)",
        en: "National Identity Card (CNIE) Guidance",
      },
      description: {
        ar: "نظرة عامة وإرشادات عملية لإعداد ملف الحصول على البطاقة الوطنية للتعريف الإلكترونية أو تجديدها عبر البوابة الرسمية.",
        fr: "Aperçu pratique pour préparer une demande ou un renouvellement de la CNIE via le portail officiel.",
        en: "Practical overview for preparing a new CNIE application or renewal via the official portal.",
      },
      eligibility: {
        ar: "المواطنات والمواطنون المغاربة (في حالات الإحداث الأول، التجديد، تغيير المعطيات، أو الضياع/التلف).",
        fr: "Citoyens marocains (première demande, renouvellement, modification ou perte/détérioration).",
        en: "Moroccan citizens (first issuance, renewal, data update, or loss/damage).",
      },
      whereToApply: {
        ar: "تعبئة الاستمارة وحجز الموعد عبر البوابة الرسمية cnie.ma ثم التوجه إلى مركز تسجيل المعطيات التعريفية المختص.",
        fr: "Pré-demande et rendez-vous sur cnie.ma puis dépôt au centre d'enregistrement compétent.",
        en: "Pre-application and appointment on cnie.ma followed by visiting the relevant registration center.",
      },
      requiredDocuments: {
        ar: [
          "الاستمارة المسبقة للطلب (يتم إنشاؤها عبر cnie.ma حسب الحالة)",
          "البطاقة الوطنية السابقة في حالة التجديد (أو تصريح بالضياع عند الاقتضاء)",
          "صور شمسية حديثة وفق المواصفات المعلنة في البوابة الرسمية",
          "الوثائق التبريرية للحالة المدنية أو الإقامة حسب ما يطلبه المركز المختص",
        ],
        fr: [
          "Formulaire de pré-demande généré sur cnie.ma selon votre situation",
          "Ancienne CNIE en cas de renouvellement (ou déclaration de perte si nécessaire)",
          "Photos d'identité récentes conformes aux normes indiquées sur le portail officiel",
          "Justificatifs d'état civil ou de résidence requis selon votre cas",
        ],
        en: [
          "Pre-application form generated on cnie.ma based on your case",
          "Previous CNIE for renewals (or loss declaration when applicable)",
          "Recent ID photos meeting the specifications on the official portal",
          "Supporting civil status or residence documents requested for your situation",
        ],
      },
      instructions: {
        ar: [
          "ادخل إلى البوابة الرسمية cnie.ma واختر نوع الطلب المناسب (إحداث أول، تجديد، ضياع...).",
          "املأ المعلومات المطلوبة وتأكد من تطابقها مع وثائقك الرسمية.",
          "احجز موعداً لدى مركز تسجيل المعطيات التعريفية القريب منك.",
          "اطبع وصل الموعد والملف وتوجه إلى المركز في الوقت المحدد مع الوثائق الأصلية.",
          "تابع حالة إنجاز البطاقة عبر البوابة الرسمية بعد إيداع الملف.",
        ],
        fr: [
          "Accédez au portail officiel cnie.ma et choisissez le motif de la demande.",
          "Renseignez les informations demandées en vérifiant leur exactitude.",
          "Prenez un rendez-vous auprès du centre d'enregistrement compétent.",
          "Imprimez le récapitulatif et présentez-vous avec les pièces originales.",
          "Suivez l'avancement de votre carte sur le portail officiel.",
        ],
        en: [
          "Visit the official portal cnie.ma and select your application type.",
          "Fill in your details accurately matching your official documents.",
          "Book an appointment at your designated registration center.",
          "Print the confirmation and attend your appointment with original documents.",
          "Track your card status through the official portal.",
        ],
      },
      notes: {
        ar: [
          "تختلف الوثائق والرسوم (الطابع) حسب الحالة؛ يُرجى التحقق دائماً من البوابة الرسمية cnie.ma قبل الموعد.",
          "قريب منصة معلوماتية مستقلة ولا تطلب منك أبداً إدخال رقم بطاقتك الوطنية أو كلمات المرور الخاصة بك.",
        ],
        fr: [
          "Les pièces exactes et droits de timbre varient selon la situation ; vérifiez sur cnie.ma avant votre rendez-vous.",
          "QAREEB est une plateforme indépendante et ne vous demande jamais votre numéro CNIE ni vos mots de passe.",
        ],
        en: [
          "Exact documents and stamp fees vary by case; always confirm on cnie.ma before your appointment.",
          "QAREEB is an independent platform and never asks for your ID number or passwords.",
        ],
      },
      keywords: [
        "cnie",
        "cin",
        "carte nationale",
        "identite",
        "البطاقة الوطنية",
        "تجديد البطاقة الوطنية",
        "لاكارت",
        "national id",
        "identity card",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.cnie.ma",
      sourceOrganization: {
        ar: "البوابة الرسمية للبطاقة الوطنية للتعريف الإلكترونية (cnie.ma)",
        fr: "Portail officiel CNIE (cnie.ma)",
        en: "Official CNIE Portal (cnie.ma)",
      },
      verificationStatus: "needs_review",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-passport",
      slug: "moroccan-passport-guidance",
      categoryId: "cat-identity",
      title: {
        ar: "إرشادات طلب أو تجديد جواز السفر البيومتري",
        fr: "Guide de demande ou renouvellement du passeport biométrique",
        en: "Biometric Passport Application Guidance",
      },
      description: {
        ar: "معلومات عامة لمساعدتك على فهم خطوات تقديم طلب جواز السفر البيومتري المغربي والرجوع إلى البوابة الرسمية.",
        fr: "Informations générales pour comprendre les étapes du passeport biométrique marocain via le portail officiel.",
        en: "General guidance to understand Moroccan biometric passport application steps and official portal access.",
      },
      eligibility: {
        ar: "المواطنات والمواطنون المغاربة داخل المغرب أو المقيمون بالخارج (عبر المصالح القنصلية).",
        fr: "Citoyens marocains résidant au Maroc ou à l'étranger (via les consulats).",
        en: "Moroccan citizens residing in Morocco or abroad (via consular services).",
      },
      whereToApply: {
        ar: "تعبئة الاستمارة عبر البوابة الرسمية passeport.ma وإيداع الملف لدى السلطة الإدارية المحلية المختصة.",
        fr: "Remplissage du formulaire sur passeport.ma puis dépôt auprès de l'autorité administrative locale.",
        en: "Complete the form on passeport.ma and submit the file at the relevant local administrative authority.",
      },
      requiredDocuments: {
        ar: [
          "استمارة طلب جواز السفر مستخرجة من البوابة الرسمية passeport.ma",
          "الوثيقة التعريفية السارية المفعول حسب السن والحالة (مثل CNIE)",
          "صور تعريفية مطابقة للمواصفات المحددة على البوابة الرسمية",
          "واجبات الطابع الإلكتروني وأي وثائق إضافية مذكورة في passeport.ma",
        ],
        fr: [
          "Formulaire de demande édité depuis passeport.ma",
          "Pièce d'identité en cours de validité selon l'âge et la situation (ex. CNIE)",
          "Photos conformes aux exigences publiées sur passeport.ma",
          "Timbre fiscal électronique et pièces complémentaires selon le cas",
        ],
        en: [
          "Application form generated from passeport.ma",
          "Valid identity document according to age and status (e.g., CNIE)",
          "Photos complying with passeport.ma specifications",
          "Electronic fiscal stamp and any case-specific documents listed on passeport.ma",
        ],
      },
      instructions: {
        ar: [
          "اطلع على اللائحة المحدثة للوثائق عبر البوابة الرسمية passeport.ma.",
          "املأ الاستمارة الإلكترونية بدقة واطبعها.",
          "اجمع الوثائق المطلوبة وتوجه لإيداع الملف لدى المصلحة المختصة.",
          "احتفظ بوصل الإيداع وتابع مآل الطلب عبر الخدمة الرسمية للتتبع.",
        ],
        fr: [
          "Consultez la liste à jour des pièces sur le portail officiel passeport.ma.",
          "Remplissez et imprimez le formulaire en ligne.",
          "Déposez votre dossier complet auprès du service compétent.",
          "Conservez le récépissé et suivez votre demande sur le portail officiel.",
        ],
        en: [
          "Check the latest document list on the official portal passeport.ma.",
          "Fill out and print the online application form.",
          "Submit your complete file to the competent authority.",
          "Keep your receipt and track progress via the official tracking service.",
        ],
      },
      notes: {
        ar: [
          "يُرجى التحقق من مبلغ الطابع الإلكتروني ومدة الإنجاز الحالية مباشرة من passeport.ma.",
        ],
        fr: [
          "Veuillez vérifier le montant du timbre fiscal et les délais actuels directement sur passeport.ma.",
        ],
        en: [
          "Please verify current fiscal stamp fees and processing times directly on passeport.ma.",
        ],
      },
      keywords: [
        "passport",
        "passeport",
        "جواز السفر",
        "الباسبور",
        "biometrique",
        "travel",
        "renewal",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.passeport.ma",
      sourceOrganization: {
        ar: "البوابة الرسمية لجواز السفر المغربي (passeport.ma)",
        fr: "Portail officiel du passeport marocain (passeport.ma)",
        en: "Official Moroccan Passport Portal (passeport.ma)",
      },
      verificationStatus: "needs_review",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-birth-cert",
      slug: "birth-certificate-watiqa",
      categoryId: "cat-civil",
      title: {
        ar: "طلب نسخة من عقد الازدياد (بوابة وثيقة)",
        fr: "Demande d'acte de naissance (portail Watiqa)",
        en: "Birth Certificate Request (Watiqa Portal)",
      },
      description: {
        ar: "شرح مبسط لطلب نسخ موجزة أو كاملة من عقود الازدياد عبر الإنترنت أو لدى مكتب الحالة المدنية.",
        fr: "Explication simple pour demander un extrait ou une copie intégrale d'acte de naissance en ligne ou en bureau d'état civil.",
        en: "Simple guide to requesting short or full birth certificates online or at the civil status office.",
      },
      eligibility: {
        ar: "الأشخاص المسجلون في سجلات الحالة المدنية بالمغرب أو أولياؤهم القانونيون حسب الضوابط المعمول بها.",
        fr: "Personnes inscrites à l'état civil au Maroc ou représentants légaux selon la réglementation.",
        en: "Individuals registered in Moroccan civil status records or legal guardians per applicable rules.",
      },
      whereToApply: {
        ar: "عبر منصة وثيقة الرسمية watiqa.ma (بالنسبة للجماعات المنخرطة) أو لدى مكتب الحالة المدنية بمحل الازدياد.",
        fr: "Via le portail officiel watiqa.ma (pour les communes éligibles) ou au bureau d'état civil du lieu de naissance.",
        en: "Via the official watiqa.ma portal (for participating municipalities) or at the civil status office of birth.",
      },
      requiredDocuments: {
        ar: [
          "معطيات رسم الازدياد (رقم العقد وسنة الازدياد عند توفرهما)",
          "معلومات جماعة أو مقاطعة التسجيل",
          "معلومات التوصيل في حالة الطلب عبر الإنترنت من watiqa.ma",
        ],
        fr: [
          "Références de l'acte de naissance (numéro et année si disponibles)",
          "Commune ou arrondissement d'enregistrement",
          "Coordonnées de livraison en cas de demande en ligne via watiqa.ma",
        ],
        en: [
          "Birth record references (act number and year if available)",
          "Municipality or district of registration",
          "Delivery details when ordering online through watiqa.ma",
        ],
      },
      instructions: {
        ar: [
          "تحقق مما إذا كانت جماعة الازدياد منخرطة في خدمة watiqa.ma.",
          "اختر نوع الوثيقة المطلوبة (موجز أو نسخة كاملة) واللغة.",
          "أدخل المعطيات المطلوبة وتأكد من دقتها.",
          "اتبع خطوات تأكيد الطلب والتوصيل المعلنة في البوابة الرسمية.",
        ],
        fr: [
          "Vérifiez si votre commune est couverte par le service watiqa.ma.",
          "Choisissez le type d'acte souhaité (extrait ou copie intégrale) et la langue.",
          "Saisissez les références exactes de l'acte.",
          "Suivez les étapes de confirmation et d'envoi indiquées sur le portail.",
        ],
        en: [
          "Check whether your municipality participates in watiqa.ma.",
          "Select the document type (short extract or full copy) and language.",
          "Enter the exact record references.",
          "Follow the confirmation and delivery steps on the official portal.",
        ],
      },
      notes: {
        ar: [
          "تختلف رسوم الإرسال ومدة التوصل حسب الخدمة ومحل السكنى؛ تحقق دائماً عبر watiqa.ma.",
        ],
        fr: [
          "Les frais d'envoi et délais dépendent du service et de la destination ; vérifiez sur watiqa.ma.",
        ],
        en: [
          "Delivery fees and timelines depend on the service and destination; always check watiqa.ma.",
        ],
      },
      keywords: [
        "birth certificate",
        "acte de naissance",
        "عقد الازدياد",
        "حالة مدنية",
        "وثيقة",
        "watiqa",
        "etat civil",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.watiqa.ma",
      sourceOrganization: {
        ar: "البوابة الرسمية لوثائق الحالة المدنية (watiqa.ma)",
        fr: "Portail officiel d'état civil (watiqa.ma)",
        en: "Official Civil Status Portal (watiqa.ma)",
      },
      verificationStatus: "needs_review",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-school-reg",
      slug: "school-registration-guidance",
      categoryId: "cat-education",
      title: {
        ar: "إرشادات التسجيل وإعادة التسجيل المدرسي",
        fr: "Guide d'inscription et réinscription scolaire",
        en: "School Registration & Re-enrollment Guidance",
      },
      description: {
        ar: "توجيه عام لأولياء الأمور والتلاميذ حول متابعة مواعيد التسجيل وإعادة التسجيل بالمؤسسات التعليمية.",
        fr: "Orientation générale pour les parents et élèves concernant les inscriptions et réinscriptions scolaires.",
        en: "General guidance for parents and students on school registration and re-enrollment schedules.",
      },
      eligibility: {
        ar: "التلاميذ وأولياء أمورهم بالمؤسسات التعليمية العمومية أو الخصوصية.",
        fr: "Élèves et parents d'élèves des établissements scolaires publics ou privés.",
        en: "Students and parents in public or private educational institutions.",
      },
      whereToApply: {
        ar: "المؤسسة التعليمية المعنية والخدمات الرقمية لوزارة التربية الوطنية (men.gov.ma).",
        fr: "Établissement scolaire concerné et services numériques du Ministère de l'Éducation Nationale.",
        en: "The relevant school and digital services of the Ministry of National Education (men.gov.ma).",
      },
      requiredDocuments: {
        ar: [
          "الوثائق التي تحددها المؤسسة التعليمية المعنية حسب المستوى",
          "ملف التلميذ المدرسي عند الانتقال أو إعادة التسجيل",
          "المعلومات الرسمية لولي الأمر حسب طلب إدارة المؤسسة",
        ],
        fr: [
          "Pièces précisées par l'établissement scolaire selon le niveau",
          "Dossier scolaire de l'élève en cas de transfert ou réinscription",
          "Coordonnées officielles du tuteur légal demandées par l'établissement",
        ],
        en: [
          "Documents specified by the school for the relevant grade level",
          "Student academic file when transferring or re-enrolling",
          "Guardian contact details requested by the school administration",
        ],
      },
      instructions: {
        ar: [
          "راجع البلاغات الرسمية لوزارة التربية الوطنية وموعد انطلاق التسجيل.",
          "تواصل مع إدارة المؤسسة التعليمية للتأكد من لائحة الوثائق الخاصة بالمستوى.",
          "جهز الملف وسلمه داخل الآجال المحددة.",
        ],
        fr: [
          "Consultez les communiqués officiels du ministère pour les dates d'inscription.",
          "Confirmez la liste exacte des pièces auprès de l'administration de l'école.",
          "Déposez le dossier complet dans les délais annoncés.",
        ],
        en: [
          "Check official ministry announcements for registration dates.",
          "Confirm the exact document list with the school administration.",
          "Submit the complete file within the announced deadlines.",
        ],
      },
      notes: {
        ar: [
          "تختلف تفاصيل الملفات والمواعيد بين كل موسم دراسي ومؤسسة؛ يُنصح بمراجعة men.gov.ma.",
        ],
        fr: [
          "Les pièces et dates varient selon l'année scolaire et l'établissement ; consultez men.gov.ma.",
        ],
        en: [
          "Requirements and dates vary by school year and institution; consult men.gov.ma.",
        ],
      },
      keywords: [
        "school registration",
        "inscription scolaire",
        "تسجيل مدرسي",
        "مدرسة",
        "massar",
        "education",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.men.gov.ma",
      sourceOrganization: {
        ar: "وزارة التربية الوطنية والتعليم الأولي والرياضة (men.gov.ma)",
        fr: "Ministère de l'Éducation Nationale (men.gov.ma)",
        en: "Ministry of National Education (men.gov.ma)",
      },
      verificationStatus: "needs_review",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-student-cert",
      slug: "student-certificate-information",
      categoryId: "cat-education",
      title: {
        ar: "معلومات حول طلب شهادة مدرسية",
        fr: "Informations sur le certificat de scolarité",
        en: "Student Certificate Information",
      },
      description: {
        ar: "كيف تحصل على شهادة مدرسية لإثبات متابعة الدراسة لدى المؤسسات التعليمية.",
        fr: "Comment obtenir un certificat de scolarité attestant de votre inscription auprès de votre établissement.",
        en: "How to obtain a student certificate confirming enrollment from your educational institution.",
      },
      eligibility: {
        ar: "التلاميذ والطلبة المسجلون بانتظام بإحدى المؤسسات التعليمية أو الجامعية.",
        fr: "Élèves et étudiants régulièrement inscrits dans un établissement scolaire ou universitaire.",
        en: "Students actively enrolled in a school or university institution.",
      },
      whereToApply: {
        ar: "إدارة المؤسسة التعليمية أو مصلحة شؤون الطلبة بالجامعة/الكلية المعنية.",
        fr: "Administration de l'établissement scolaire ou service de scolarité universitaire.",
        en: "School administration office or university student affairs desk.",
      },
      requiredDocuments: {
        ar: [
          "رقم المسار أو بطاقة الطالب حسب نوع المؤسسة",
          "تقديم طلب مباشر لدى الإدارة أو عبر الفضاء الرقمي إن كان متاحاً بالمؤسسة",
        ],
        fr: [
          "Code Massar ou carte d'étudiant selon l'établissement",
          "Demande auprès de l'administration ou via l'ENT si disponible",
        ],
        en: [
          "Massar code or student ID depending on the institution",
          "Request submitted at the office or via the institution's digital portal if available",
        ],
      },
      instructions: {
        ar: [
          "تأكد من تسجيلك الفعلي للموسم الدراسي الجاري.",
          "اطلب الشهادة المدرسية من إدارة المؤسسة أو عبر بوابتها الرقمية إن وجدت.",
          "راجع صحة الاسم وتاريخ الازدياد والمستوى الدراسي فور تسلم الوثيقة.",
        ],
        fr: [
          "Vérifiez votre inscription pour l'année scolaire en cours.",
          "Demandez le certificat auprès de l'administration ou sur le portail dédié.",
          "Vérifiez vos nom, date de naissance et niveau dès réception.",
        ],
        en: [
          "Ensure your enrollment is active for the current academic year.",
          "Request the certificate from your school office or online portal if available.",
          "Verify your name, birth date, and grade level immediately upon receipt.",
        ],
      },
      notes: {
        ar: [
          "لمزيد من المعلومات حول المساطر الرسمية الموحدة، يمكن مراجعة بوابة service-public.ma.",
        ],
        fr: [
          "Pour les démarches officielles, vous pouvez consulter service-public.ma.",
        ],
        en: [
          "For official procedures, consult service-public.ma.",
        ],
      },
      keywords: [
        "student certificate",
        "certificat de scolarite",
        "شهادة مدرسية",
        "attestation scolaire",
        "تعليم",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.service-public.ma",
      sourceOrganization: {
        ar: "البوابة الوطنية للخدمات العمومية (service-public.ma)",
        fr: "Portail national des services publics (service-public.ma)",
        en: "National Public Services Portal (service-public.ma)",
      },
      verificationStatus: "needs_review",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-scholarship",
      slug: "university-scholarship-guidance",
      categoryId: "cat-education",
      title: {
        ar: "توجيهات عامة حول المنحة الجامعية",
        fr: "Guide général sur la bourse universitaire",
        en: "University Scholarship Guidance",
      },
      description: {
        ar: "معلومات تمهيدية لتتبع إعلانات وشروط الترشح للمنح الجامعية بالمغرب عبر المصادر الرسمية.",
        fr: "Informations de base pour suivre les annonces et modalités des bourses universitaires au Maroc.",
        en: "Introductory guidance to follow university scholarship announcements and criteria in Morocco.",
      },
      eligibility: {
        ar: "الطلبة والتلاميذ المقبلون على التعليم العالي وفق الشروط الاجتماعية والأكاديمية المعلنة رسمياً كل سنة.",
        fr: "Étudiants et bacheliers selon les critères sociaux et académiques publiés officiellement chaque année.",
        en: "Students and high school graduates meeting the social and academic criteria published officially each year.",
      },
      whereToApply: {
        ar: "عبر البوابات الرسمية التي تعلن عنها وزارة التعليم العالي والبحث العلمي والابتكار سنوياً (enssup.gov.ma).",
        fr: "Via les portails officiels annoncés chaque année par le ministère (enssup.gov.ma).",
        en: "Through the official portals announced annually by the Ministry of Higher Education (enssup.gov.ma).",
      },
      requiredDocuments: {
        ar: [
          "الوثائق المعلن عنها في دورية المنحة الخاصة بالسنة الجامعية الجارية",
          "معطيات التسجيل الدراسي والوضعية الاجتماعية كما تحددها المنصة الرسمية",
        ],
        fr: [
          "Pièces demandées dans la note officielle de l'année universitaire en cours",
          "Informations scolaires et sociales requises par la plateforme officielle",
        ],
        en: [
          "Documents listed in the official circular for the current academic year",
          "Academic and household details required by the official platform",
        ],
      },
      instructions: {
        ar: [
          "تابع الإعلانات الرسمية الصادرة عن وزارة التعليم العالي والبحث العلمي والابتكار.",
          "تحقق من آجال فتح وإغلاق منصة الترشح حتى لا يفوتك الموعد.",
          "أدخل المعطيات بدقة واحتفظ بوصل التقديم الإلكتروني.",
        ],
        fr: [
          "Suivez les communiqués officiels du ministère de l'Enseignement supérieur.",
          "Notez les dates d'ouverture et de clôture de la plateforme.",
          "Saisissez vos informations avec soin et conservez le récépissé.",
        ],
        en: [
          "Monitor official announcements from the Ministry of Higher Education.",
          "Track platform opening and closing deadlines carefully.",
          "Submit accurate details and keep your electronic confirmation receipt.",
        ],
      },
      notes: {
        ar: [
          "شروط الاستحقاق والمبالغ تحددها النصوص التنظيمية الرسمية فقط؛ لا تعتمد على شائعات غير موثقة.",
        ],
        fr: [
          "Les critères d'éligibilité et montants sont définis exclusivement par les textes officiels.",
        ],
        en: [
          "Eligibility criteria and amounts are set exclusively by official government notices.",
        ],
      },
      keywords: [
        "scholarship",
        "bourse",
        "منحة",
        "المنحة الجامعية",
        "minhaty",
        "university",
        "enssup",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.enssup.gov.ma",
      sourceOrganization: {
        ar: "وزارة التعليم العالي والبحث العلمي والابتكار (enssup.gov.ma)",
        fr: "Ministère de l'Enseignement Supérieur (enssup.gov.ma)",
        en: "Ministry of Higher Education (enssup.gov.ma)",
      },
      verificationStatus: "needs_review",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-employment",
      slug: "employment-registration-anapec",
      categoryId: "cat-employment",
      title: {
        ar: "التسجيل كباحث عن عمل (أنابيك)",
        fr: "Inscription en tant que chercheur d'emploi (ANAPEC)",
        en: "Employment Registration Guidance (ANAPEC)",
      },
      description: {
        ar: "إرشادات عامة للباحثين عن عمل حول التسجيل في بوابة الوكالة الوطنية لإنعاش التشغيل والكفاءات.",
        fr: "Guide général pour les chercheurs d'emploi souhaitant s'inscrire sur le portail officiel de l'ANAPEC.",
        en: "General guidance for job seekers registering on the official ANAPEC portal.",
      },
      eligibility: {
        ar: "الباحثون عن عمل والخريجون وحاملو الشهادات أو الكفاءات الراغبون في الاستفادة من خدمات الوساطة في التشغيل.",
        fr: "Demandeurs d'emploi, diplômés et candidats souhaitant accéder aux services d'intermédiation.",
        en: "Job seekers, graduates, and candidates seeking employment mediation services.",
      },
      whereToApply: {
        ar: "البوابة الرسمية للوكالة الوطنية لإنعاش التشغيل والكفاءات (anapec.org) أو الوكالة القريبة منك.",
        fr: "Portail officiel ANAPEC (anapec.org) ou agence locale.",
        en: "Official ANAPEC portal (anapec.org) or your nearest local agency.",
      },
      requiredDocuments: {
        ar: [
          "بيانات السيرة الذاتية المحدثة (CV)",
          "الوثائق المدرسية والمهنية (الدبلومات، شواهد التجربة إن وجدت)",
          "وثيقة التعريف السارية المفعول عند الموعد في الوكالة",
        ],
        fr: [
          "CV à jour",
          "Diplômes et attestations d'expérience le cas échéant",
          "Pièce d'identité valide lors du rendez-vous en agence",
        ],
        en: [
          "Up-to-date CV",
          "Diplomas and experience certificates where applicable",
          "Valid identity document when visiting an agency",
        ],
      },
      instructions: {
        ar: [
          "قم بإنشاء حساب باحث عن عمل عبر البوابة الرسمية anapec.org.",
          "املأ معلوماتك الأكاديمية والمهنية بدقة.",
          "اطلع على عروض الشغل والمواكبة المتاحة حسب جهتك وتخصصك.",
          "توجه عند الحاجة إلى الوكالة لتفعيل ملفك أو حضور ورشات المواكبة.",
        ],
        fr: [
          "Créez un compte chercheur d'emploi sur anapec.org.",
          "Complétez votre profil académique et professionnel.",
          "Consultez les offres d'emploi et services d'accompagnement disponibles.",
          "Rendez-vous en agence si nécessaire pour valider ou activer votre dossier.",
        ],
        en: [
          "Create a job seeker account on anapec.org.",
          "Complete your academic and professional profile.",
          "Browse available job offers and career support programs.",
          "Visit a local agency if required to activate your file.",
        ],
      },
      notes: {
        ar: [
          "تحقق دائماً من الإعلانات الرسمية وشروط الاستفادة من البرامج الوطنية للتشغيل على anapec.org.",
        ],
        fr: [
          "Vérifiez toujours les annonces officielles et conditions des programmes sur anapec.org.",
        ],
        en: [
          "Always verify official program announcements and conditions on anapec.org.",
        ],
      },
      keywords: [
        "employment",
        "job",
        "anapec",
        "شغل",
        "عمل",
        "أنابيك",
        "emploi",
        "cv",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.anapec.org",
      sourceOrganization: {
        ar: "الوكالة الوطنية لإنعاش التشغيل والكفاءات (anapec.org)",
        fr: "ANAPEC (anapec.org)",
        en: "ANAPEC (anapec.org)",
      },
      verificationStatus: "needs_review",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-business",
      slug: "starting-a-business-morocco",
      categoryId: "cat-business",
      title: {
        ar: "إرشادات إحداث مقاولة في المغرب",
        fr: "Guide de création d'entreprise au Maroc",
        en: "Business Creation Guidance in Morocco",
      },
      description: {
        ar: "مدخل واضح لفهم المراحل الرئيسية لإحداث مقاولة والوصول إلى المنصة الرسمية لإنشاء المقاولات عن بعد.",
        fr: "Introduction claire aux grandes étapes de création d'entreprise via le portail officiel directentreprise.ma.",
        en: "Clear introduction to the main steps for starting a business using Morocco's official directentreprise.ma portal.",
      },
      eligibility: {
        ar: "الأشخاص الذاتيون أو المعنويون الراغبون في تأسيس نشاط تجاري أو شركة بالمغرب.",
        fr: "Porteurs de projets et investisseurs souhaitant créer une entreprise au Maroc.",
        en: "Entrepreneurs and investors planning to establish a business in Morocco.",
      },
      whereToApply: {
        ar: "المنصة الرسمية directentreprise.ma أو المركز الجهوي للاستثمار المختص.",
        fr: "Portail officiel directentreprise.ma ou Centre Régional d'Investissement (CRI).",
        en: "Official portal directentreprise.ma or the relevant Regional Investment Center (CRI).",
      },
      requiredDocuments: {
        ar: [
          "اختيار الشكل القانوني المناسب للنشاط (بمساعدة مهنية عند الحاجة)",
          "الوثائق التأسيسية المطلوبة حسب نوع الشركة أو النشاط",
          "توطين أو عقد كراء المقر وفق ما تحدده المنصة الرسمية",
        ],
        fr: [
          "Choix de la forme juridique adaptée (avec accompagnement professionnel si besoin)",
          "Documents constitutifs requis selon le type de société",
          "Justificatif de siège social ou domiciliation selon le portail officiel",
        ],
        en: [
          "Selection of the appropriate legal structure (with professional advice if needed)",
          "Founding documents required for the specific business type",
          "Registered office or domiciliation proof as specified by the official portal",
        ],
      },
      instructions: {
        ar: [
          "حدد نوع النشاط والشكل القانوني الملائم لمشروعك.",
          "اطلع على المساطر والنماذج المحدثة عبر بوابة directentreprise.ma.",
          "أعد الوثائق القانونية وتأكد من استيفاء متطلبات السجل التجاري والضريبي.",
          "تتبع ملفك عبر المنصة الرسمية أو استعن بمحاسب/مستشار قانوني معتمد.",
        ],
        fr: [
          "Définissez votre activité et la forme juridique la plus adaptée.",
          "Consultez les démarches actualisées sur directentreprise.ma.",
          "Préparez les documents légaux requis pour l'immatriculation.",
          "Suivez votre dossier en ligne ou faites-vous accompagner par un professionnel agréé.",
        ],
        en: [
          "Define your business activity and suitable legal form.",
          "Review updated procedures on directentreprise.ma.",
          "Prepare the required legal documents for registration.",
          "Track your application online or work with a licensed advisor.",
        ],
      },
      notes: {
        ar: [
          "قد تختلف الرسوم والمتطلبات القانونية حسب الشكل القانوني والمدينة؛ هذه المعلومات إرشادية وليست استشارة قانونية.",
        ],
        fr: [
          "Les frais et obligations légales varient selon la forme juridique ; ce guide est informatif et ne constitue pas un conseil juridique.",
        ],
        en: [
          "Fees and legal obligations vary by entity type; this guide is informational and not legal advice.",
        ],
      },
      keywords: [
        "business",
        "entreprise",
        "creation entreprise",
        "إحداث مقاولة",
        "تأسيس شركة",
        "directentreprise",
        "startup",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.directentreprise.ma",
      sourceOrganization: {
        ar: "المنصة الرسمية لإحداث المقاولات (directentreprise.ma)",
        fr: "Portail officiel directentreprise.ma",
        en: "Official Business Creation Portal (directentreprise.ma)",
      },
      verificationStatus: "unverified",
      lastVerifiedAt: null,
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
    {
      id: "proc-public-portal",
      slug: "morocco-public-services-portal",
      categoryId: "cat-other",
      title: {
        ar: "دليل استخدام البوابة الوطنية للخدمات العمومية",
        fr: "Utiliser le portail national des services publics",
        en: "Using the National Public Services Portal",
      },
      description: {
        ar: "كيف تجد المساطر الإدارية الرسمية وتتحقق من الوثائق والجهات المختصة مباشرة عبر service-public.ma.",
        fr: "Comment retrouver les procédures administratives officielles et les administrations compétentes sur service-public.ma.",
        en: "How to find official administrative procedures and responsible authorities directly on service-public.ma.",
      },
      eligibility: {
        ar: "عموم المرتفقين والمواطنين والمهنيين بالمغرب.",
        fr: "Tous les usagers, citoyens et professionnels au Maroc.",
        en: "All citizens, residents, and professionals in Morocco.",
      },
      whereToApply: {
        ar: "مباشرة عبر الإنترنت: service-public.ma.",
        fr: "Directement en ligne : service-public.ma.",
        en: "Directly online: service-public.ma.",
      },
      requiredDocuments: {
        ar: [
          "لا توجد وثائق مطلوبة للبحث والتصفح عبر البوابة المعلوماتية",
        ],
        fr: [
          "Aucun document requis pour consulter le portail d'information",
        ],
        en: [
          "No documents required to browse the informational portal",
        ],
      },
      instructions: {
        ar: [
          "افتح الموقع الرسمي service-public.ma.",
          "استخدم شريط البحث أو التصنيفات الموضوعاتية للوصول إلى المسطرة المطلوبة.",
          "تحقق من الجهة الإدارية المختصة والروابط الرسمية الخاصة بالمسطرة.",
        ],
        fr: [
          "Ouvrez le site officiel service-public.ma.",
          "Utilisez la recherche ou les thématiques pour trouver la démarche.",
          "Consultez l'administration compétente et les liens officiels associés.",
        ],
        en: [
          "Open the official website service-public.ma.",
          "Use search or topic categories to locate your procedure.",
          "Check the responsible authority and official links provided.",
        ],
      },
      notes: {
        ar: [
          "يُعتبر service-public.ma المرجع الرسمي الأول للمساطر الإدارية في المغرب.",
        ],
        fr: [
          "service-public.ma constitue la référence officielle principale des procédures au Maroc.",
        ],
        en: [
          "service-public.ma is the primary official reference for administrative procedures in Morocco.",
        ],
      },
      keywords: [
        "service-public",
        "portal",
        "بوابة",
        "الخدمات العمومية",
        "maroc.ma",
        "مسطرة",
      ],
      fees: null,
      processingTime: null,
      officialSourceUrl: "https://www.service-public.ma",
      sourceOrganization: {
        ar: "البوابة الوطنية للخدمات العمومية (service-public.ma)",
        fr: "Portail national des services publics (service-public.ma)",
        en: "National Public Services Portal (service-public.ma)",
      },
      verificationStatus: "verified",
      lastVerifiedAt: "2026-12-01T10:00:00.000Z",
      published: true,
      viewsCount: 0,
      createdAt: created,
      updatedAt: created,
    },
  ];
}

export function getSeedUsers(): UserProfile[] {
  const now = "2026-12-01T10:00:00.000Z";
  return [
    {
      id: "user-demo",
      fullName: "مستخدم تجريبي — QAREEB",
      email: "demo@qareeb.ma",
      passwordHash: hashPassword("DemoQareeb2026!"),
      preferredLanguage: "ar",
      role: "user",
      theme: "light",
      notificationsEnabled: true,
      emailVerified: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "user-admin",
      fullName: "مدير المنصة — QAREEB",
      email: "admin@qareeb.ma",
      passwordHash: hashPassword("AdminQareeb2026!"),
      preferredLanguage: "ar",
      role: "admin",
      theme: "light",
      notificationsEnabled: true,
      emailVerified: true,
      createdAt: now,
      updatedAt: now,
    },
  ];
}
