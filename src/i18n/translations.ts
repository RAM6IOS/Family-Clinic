import type { Language } from '../constants/clinic';

export interface TranslationContent {
  dir: 'ltr' | 'rtl';
  pageTitles: {
    home: string;
    services: string;
    about: string;
    appointment: string;
    contact: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    cta: string;
    ctaMobile: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    brandAlt: string;
  };
  footer: {
    description: string;
    navTitle: string;
    navLinks: {
      home: string;
      services: string;
      appointment: string;
      about: string;
      contact: string;
    };
    contactTitle: string;
    address: string;
    whatsappCta: string;
    copyright: string;
    locationShort: string;
  };
  home: {
    heroBadge: string;
    heroBadgeMobile: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroWhatsapp: string;
    infoAddress: string;
    heroImgAlt: string;
    introKicker: string;
    introTitle: string;
    introP1: string;
    introP2: string;
    introLink: string;
    introImgAlt: string;
    servicesKicker: string;
    servicesTitle: string;
    servicesSubtitle: string;
    servicesAll: string;
    servicesAllMobile: string;
    servicesCards: [
      { title: string; subtitle: string; description: string },
      { title: string; subtitle: string; description: string },
      { title: string; subtitle: string; description: string }
    ];
    whyKicker: string;
    whyTitle: string;
    whyCards: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string }
    ];
    ctaKicker: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
    ctaWhatsapp: string;
    locTitle: string;
    addressLabel: string;
    addressFull: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    locLink: string;
  };
  services: {
    kicker: string;
    title: string;
    desc: string;
    cards: Array<{
      id: string;
      icon: string;
      title: string;
      subtitle: string;
      description: string;
      actionLabel?: string;
      consultationValue?: string;
      isPlaceholder?: boolean;
      placeholderFooter?: string;
    }>;
    bottomCtaTitle: string;
    bottomCtaDesc: string;
    bottomCtaBtn: string;
  };
  about: {
    kicker: string;
    title: string;
    desc: string;
    docRole: string;
    docName: string;
    docBio: string;
    docQualificationsTitle: string;
    docQualificationsDesc: string;
    docCta: string;
    docImgAlt: string;
    philKicker: string;
    philTitle: string;
    philCards: [
      { icon: string; title: string; description: string },
      { icon: string; title: string; description: string },
      { icon: string; title: string; description: string }
    ];
    envKicker: string;
    envTitle: string;
    envDesc: string;
    envLink: string;
    envImgAlt: string;
  };
  appointment: {
    kicker: string;
    title: string;
    desc: string;
    fName: string;
    fNamePlaceholder: string;
    fPhone: string;
    fPhonePlaceholder: string;
    fConsult: string;
    fConsultOptions: string[];
    fDate: string;
    fMsg: string;
    fMsgPlaceholder: string;
    fPrivacy: string;
    fSubmit: string;
    fError: string;
    confTitle: string;
    confSubtitle: string;
    confDesc: string;
    confPatient: string;
    confPhone: string;
    confConsult: string;
    confDate: string;
    confAnother: string;
    confBackHome: string;
    directTitle: string;
    directDesc: string;
    callAction: string;
    whatsappTitle: string;
    whatsappAction: string;
    addressTitle: string;
    addressValue: string;
    hoursNote: string;
  };
  contact: {
    kicker: string;
    title: string;
    desc: string;
    addressTitle: string;
    addressValue: string;
    phoneTitle: string;
    callBtn: string;
    whatsappBtn: string;
    hoursTitle: string;
    hoursMain: string;
    hoursSub: string;
    mapTitle: string;
    mapBadge: string;
    mapLandmark: string;
    mapClinicName: string;
    mapAddress: string;
    mapBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  fr: {
    dir: 'ltr',
    pageTitles: {
      home: 'Accueil — Family Clinic | Cabinet Médical Dr Messad',
      services: 'Services Médicaux — Family Clinic | Cabinet Médical Dr Messad',
      about: 'À Propos — Family Clinic | Cabinet Médical Dr Messad',
      appointment: 'Demande de Rendez-vous — Family Clinic | Cabinet Médical Dr Messad',
      contact: 'Contact & Localisation — Family Clinic | Cabinet Médical Dr Messad',
    },
    nav: {
      home: 'Accueil',
      services: 'Services',
      about: 'À propos',
      contact: 'Contact',
      cta: 'Rendez-vous',
      ctaMobile: 'Demander un rendez-vous',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageLabel: 'Choisir la langue',
      brandAlt: 'Family Clinic — Cabinet Médical Dr Messad',
    },
    footer: {
      description:
        'Cabinet Médical Dr Messad — Family Clinic. Des soins de proximité dans un cadre accueillant à Boufarik, Blida.',
      navTitle: 'Navigation',
      navLinks: {
        home: 'Accueil',
        services: 'Services Médicaux',
        appointment: 'Demande de rendez-vous',
        about: 'À propos du cabinet',
        contact: 'Contact',
      },
      contactTitle: 'Contact',
      address: 'Face Pépinière Fertas, Boufarik, Blida, Algérie',
      whatsappCta: 'Contacter sur WhatsApp',
      copyright: '© 2026 Family Clinic — Cabinet Médical Dr Messad. Tous droits réservés.',
      locationShort: 'Boufarik, Blida, Algérie',
    },
    home: {
      heroBadge: 'Cabinet Médical Dr Messad · Boufarik, Blida',
      heroBadgeMobile: 'Cabinet Dr Messad · Boufarik',
      heroTitle: 'Des soins médicaux attentifs et accessibles pour toute votre famille',
      heroSubtitle:
        'Family Clinic vous accueille à Boufarik dans un cadre serein, humain et moderne. Une écoute attentive et un accompagnement de proximité pour chaque membre de votre foyer.',
      heroCtaPrimary: 'Demander un rendez-vous',
      heroCtaSecondary: 'Découvrir nos services',
      heroWhatsapp: 'Contacter sur WhatsApp',
      infoAddress: 'Face Pépinière Fertas, Boufarik, Blida',
      heroImgAlt: 'Accueil lumineux et moderne de Family Clinic à Boufarik',
      introKicker: 'À propos du cabinet',
      introTitle: 'Une médecine de proximité centrée sur la famille',
      introP1:
        'Au cœur de Boufarik, le Cabinet Médical Dr Messad — Family Clinic — place la relation de confiance au centre de chaque consultation. Nous accompagnons les patients de tous âges dans un environnement rassurant, propre et accessible.',
      introP2:
        "Chaque visite est pensée pour vous offrir le temps d'écoute nécessaire, des explications claires et une orientation adaptée à vos besoins de santé au quotidien.",
      introLink: 'Découvrir le cabinet et le Dr Messad',
      introImgAlt: 'Consultation médicale familiale au Cabinet Dr Messad',
      servicesKicker: 'Nos prestations',
      servicesTitle: 'Aperçu des services médicaux',
      servicesSubtitle:
        'Des consultations organisées pour répondre aux besoins courants de la famille. Les prestations spécifiques non confirmées restent modifiables selon les précisions du cabinet.',
      servicesAll: 'Voir tous les services',
      servicesAllMobile: 'Tout voir',
      servicesCards: [
        {
          title: 'Consultation de médecine familiale',
          subtitle: 'Adultes, enfants & seniors',
          description:
            'Évaluation clinique attentive, écoute des symptômes et accompagnement médical personnalisé pour toute la famille.',
        },
        {
          title: 'Suivi médical & prévention',
          subtitle: 'Bilans & orientation santé',
          description:
            "Contrôles réguliers, suivi de l'état de santé général et orientation coordonnée si des examens complémentaires sont nécessaires.",
        },
        {
          title: 'Prestation complémentaire (à confirmer)',
          subtitle: 'Contenu modifiable par le cabinet',
          description:
            'Espace réservé pour une prestation ou un service médical spécifique confirmé ultérieurement par le Cabinet Dr Messad.',
        },
      ],
      whyKicker: 'Nos engagements',
      whyTitle: 'Pourquoi choisir Family Clinic',
      whyCards: [
        {
          title: 'Accueil familial',
          description: 'Une attention bienveillante adaptée aux enfants, parents et personnes âgées.',
        },
        {
          title: 'Clarté & confiance',
          description: 'Des échanges simples et transparents pour bien comprendre chaque recommandation.',
        },
        {
          title: 'Accès facile à Boufarik',
          description: 'Situé face à la Pépinière Fertas, un repère central et pratique à Blida.',
        },
        {
          title: 'Contact direct',
          description: 'Prise de contact rapide par téléphone, WhatsApp ou formulaire en ligne.',
        },
      ],
      ctaKicker: 'Rendez-vous',
      ctaTitle: "Besoin d'une consultation pour vous ou un proche ?",
      ctaDesc:
        "Envoyez votre demande de rendez-vous en ligne en moins d'une minute. Notre secrétariat vous recontactera pour confirmer l'horaire.",
      ctaBtn: 'Demander un rendez-vous',
      ctaWhatsapp: 'WhatsApp',
      locTitle: 'Informations pratiques',
      addressLabel: 'Adresse',
      addressFull: 'Face Pépinière Fertas, Boufarik, Blida, Algérie',
      phoneLabel: 'Téléphone & WhatsApp',
      hoursLabel: "Horaires d'ouverture",
      hoursValue: 'Horaires à confirmer par le cabinet (contenu modifiable)',
      locLink: 'Voir la carte et nous contacter',
    },
    services: {
      kicker: 'Cabinet Médical Dr Messad',
      title: 'Services Médicaux',
      desc: "Découvrez l'organisation des consultations au sein de Family Clinic. Les rubriques marquées « à confirmer » sont des emplacements modifiables destinés à être complétés par le cabinet.",
      cards: [
        {
          id: 'family',
          icon: 'stethoscope',
          title: 'Consultation médicale familiale',
          subtitle: 'Accueil général · Tous âges',
          description:
            "Prise en charge attentive pour les motifs de santé du quotidien, écoute du patient et accompagnement adapté à chaque tranche d'âge.",
          actionLabel: 'Demander cette consultation',
          consultationValue: 'Consultation médicale familiale',
        },
        {
          id: 'prevention',
          icon: 'monitoring',
          title: 'Suivi régulier & prévention',
          subtitle: 'Bilans de santé & conseils',
          description:
            'Accompagnement dans la durée, vérification des constantes et conseils pratiques de prévention pour préserver votre bien-être.',
          actionLabel: 'Planifier un suivi',
          consultationValue: 'Suivi médical & prévention',
        },
        {
          id: 'orientation',
          icon: 'medical_information',
          title: 'Orientation & coordination',
          subtitle: 'Parcours de soins',
          description:
            "Conseils d'orientation médicale et coordination avec les examens ou spécialistes lorsque votre situation le requiert.",
          actionLabel: 'Prendre contact',
          consultationValue: 'Orientation & bilan de santé',
        },
        {
          id: 'placeholder-1',
          icon: 'edit_note',
          title: 'Service médical 01 (à confirmer)',
          subtitle: 'Contenu modifiable',
          description:
            'Description modifiable réservée à un service ou acte confirmé par le Cabinet Médical Dr Messad.',
          isPlaceholder: true,
          placeholderFooter: 'Emplacement prêt à éditer',
        },
        {
          id: 'placeholder-2',
          icon: 'edit_note',
          title: 'Service médical 02 (à confirmer)',
          subtitle: 'Contenu modifiable',
          description:
            'Description modifiable réservée à une prestation complémentaire confirmée par le cabinet.',
          isPlaceholder: true,
          placeholderFooter: 'Emplacement prêt à éditer',
        },
        {
          id: 'placeholder-3',
          icon: 'edit_note',
          title: 'Service médical 03 (à confirmer)',
          subtitle: 'Contenu modifiable',
          description:
            'Description modifiable réservée aux informations pratiques ou actes médicaux validés par le cabinet.',
          isPlaceholder: true,
          placeholderFooter: 'Emplacement prêt à éditer',
        },
      ],
      bottomCtaTitle: "Vous souhaitez vérifier la disponibilité d'une consultation ?",
      bottomCtaDesc: 'Contactez directement le secrétariat ou envoyez votre demande en ligne.',
      bottomCtaBtn: 'Demander un rendez-vous',
    },
    about: {
      kicker: 'À propos du cabinet',
      title: 'Family Clinic — Cabinet Médical Dr Messad',
      desc: "Installé à Boufarik (Blida), Family Clinic a été pensé comme un lieu de soins chaleureux, accessible et rigoureux, dédié à l'accompagnement médical des familles.",
      docRole: 'Médecin du cabinet',
      docName: 'Dr Messad',
      docBio:
        "Le Dr Messad vous reçoit au sein de Family Clinic avec une approche humaine fondée sur l'écoute, le respect du patient et la clarté des échanges médicaux.",
      docQualificationsTitle: 'Parcours & qualifications (contenu modifiable)',
      docQualificationsDesc:
        'Espace réservé pour présenter les diplômes, formations et expériences du Dr Messad selon les informations officielles confirmées par le cabinet.',
      docCta: 'Demander un rendez-vous',
      docImgAlt: 'Dr Messad — Cabinet Médical Family Clinic à Boufarik',
      philKicker: 'Notre philosophie médicale',
      philTitle: "Une pratique guidée par l'écoute et la confiance",
      philCards: [
        {
          icon: 'hearing',
          title: 'Écoute attentive',
          description:
            'Prendre le temps nécessaire pour comprendre les préoccupations de chaque patient et de sa famille.',
        },
        {
          icon: 'handshake',
          title: 'Relation de proximité',
          description:
            'Accompagner durablement les familles de Boufarik et des environs avec simplicité et disponibilité.',
        },
        {
          icon: 'clean_hands',
          title: 'Rigueur & hygiène',
          description:
            "Un cabinet soigné, respectueux des standards d'accueil et de propreté pour votre sérénité.",
        },
      ],
      envKicker: 'Environnement professionnel',
      envTitle: 'Un cadre calme, lumineux et accueillant',
      envDesc:
        'Les espaces du Cabinet Médical Dr Messad sont aménagés pour offrir confort, discrétion et accessibilité dès votre arrivée, face à la Pépinière Fertas à Boufarik.',
      envLink: "Voir l'adresse et l'itinéraire",
      envImgAlt: "Salle de consultation et espace d'accueil moderne de Family Clinic",
    },
    appointment: {
      kicker: 'Prise de rendez-vous',
      title: 'Demander un rendez-vous',
      desc: 'Remplissez ce formulaire avec vos coordonnées. Notre secrétariat vous rappellera pour confirmer votre créneau de consultation.',
      fName: 'Nom et prénom du patient *',
      fNamePlaceholder: 'Ex. : Amine Benali',
      fPhone: 'Numéro de téléphone *',
      fPhonePlaceholder: '+213 5XX XX XX XX',
      fConsult: 'Consultation souhaitée *',
      fConsultOptions: [
        'Consultation médicale familiale',
        'Suivi médical & prévention',
        'Orientation & bilan de santé',
        'Autre demande (à préciser)',
      ],
      fDate: 'Date souhaitée *',
      fMsg: 'Message complémentaire',
      fMsgPlaceholder: 'Précisez vos disponibilités ou toute information utile pour le secrétariat...',
      fPrivacy: 'Vos informations restent confidentielles et servent uniquement à organiser votre accueil.',
      fSubmit: 'Envoyer la demande',
      fError: 'Veuillez renseigner votre nom, votre numéro de téléphone et une date souhaitée.',
      confTitle: 'Demande de rendez-vous enregistrée',
      confSubtitle: 'Cabinet Médical Dr Messad — Boufarik',
      confDesc:
        'Merci pour votre confiance. Votre demande a bien été transmise. Notre équipe vous contactera par téléphone au numéro indiqué pour confirmer votre heure de passage.',
      confPatient: 'Patient',
      confPhone: 'Téléphone',
      confConsult: 'Consultation',
      confDate: 'Date souhaitée',
      confAnother: 'Faire une autre demande',
      confBackHome: "Retour à l'accueil",
      directTitle: 'Contact direct',
      directDesc:
        'Pour une demande urgente ou pour joindre le secrétariat directement, utilisez nos coordonnées ci-dessous.',
      callAction: 'Appeler',
      whatsappTitle: 'WhatsApp Family Clinic',
      whatsappAction: 'Écrire',
      addressTitle: 'Adresse du cabinet',
      addressValue: 'Face Pépinière Fertas, Boufarik, Blida, Algérie',
      hoursNote: "Horaires d'ouverture : à confirmer par le cabinet (modifiable).",
    },
    contact: {
      kicker: 'Nous trouver & nous joindre',
      title: 'Contact & Localisation',
      desc: 'Retrouvez le Cabinet Médical Dr Messad à Boufarik, contactez-nous par téléphone ou WhatsApp, ou planifiez votre visite.',
      addressTitle: 'Adresse du cabinet',
      addressValue: 'Face Pépinière Fertas, Boufarik, Blida, Algérie',
      phoneTitle: 'Téléphone & WhatsApp',
      callBtn: 'Appeler',
      whatsappBtn: 'WhatsApp',
      hoursTitle: "Horaires d'ouverture",
      hoursMain: 'Horaires à confirmer par le cabinet (emplacement modifiable).',
      hoursSub: 'Contactez le +213 560 19 41 29 avant votre déplacement pour confirmer la disponibilité.',
      mapTitle: 'Localisation Google Maps',
      mapBadge: 'Boufarik · Blida',
      mapLandmark: 'Repère : Face Pépinière Fertas, Boufarik, Wilaya de Blida, Algérie.',
      mapClinicName: 'Family Clinic — Cabinet Médical Dr Messad',
      mapAddress: 'Face Pépinière Fertas, Boufarik, Blida, Algérie',
      mapBtn: 'Ouvrir dans Google Maps',
    },
  },
  ar: {
    dir: 'rtl',
    pageTitles: {
      home: 'الرئيسية — فاميلي كلينيك | العيادة الطبية للدكتور مسعد',
      services: 'الخدمات الطبية — فاميلي كلينيك | العيادة الطبية للدكتور مسعد',
      about: 'عن العيادة — فاميلي كلينيك | العيادة الطبية للدكتور مسعد',
      appointment: 'طلب موعد — فاميلي كلينيك | العيادة الطبية للدكتور مسعد',
      contact: 'الاتصال والموقع — فاميلي كلينيك | العيادة الطبية للدكتور مسعد',
    },
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      about: 'عن العيادة',
      contact: 'اتصل بنا',
      cta: 'حجز موعد',
      ctaMobile: 'طلب موعد طبي',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      languageLabel: 'اختيار اللغة',
      brandAlt: 'فاميلي كلينيك — العيادة الطبية للدكتور مسعد',
    },
    footer: {
      description:
        'العيادة الطبية للدكتور مسعد — فاميلي كلينيك. رعاية طبية قريبة في بيئة مريحة في بوفاريك، البليدة.',
      navTitle: 'التنقل',
      navLinks: {
        home: 'الرئيسية',
        services: 'الخدمات الطبية',
        appointment: 'طلب موعد طبي',
        about: 'عن العيادة',
        contact: 'اتصل بنا',
      },
      contactTitle: 'الاتصال',
      address: 'مقابل مشتلة فرطاس، بوفاريك، البليدة، الجزائر',
      whatsappCta: 'التواصل عبر واتساب',
      copyright: '© 2026 فاميلي كلينيك — العيادة الطبية للدكتور مسعد. جميع الحقوق محفوظة.',
      locationShort: 'بوفاريك، البليدة، الجزائر',
    },
    home: {
      heroBadge: 'العيادة الطبية للدكتور مسعد · بوفاريك، البليدة',
      heroBadgeMobile: 'عيادة الدكتور مسعد · بوفاريك',
      heroTitle: 'رعاية طبية موثوقة ومريحة لجميع أفراد عائلتكم',
      heroSubtitle:
        'ترحب بكم عيادة فاميلي كلينيك في بوفاريك في بيئة هادئة وحديثة، مع استماع دقيق ومرافقة طبية قريبة لكل أفراد العائلة.',
      heroCtaPrimary: 'طلب موعد طبي',
      heroCtaSecondary: 'اكتشف خدماتنا',
      heroWhatsapp: 'التواصل عبر واتساب',
      infoAddress: 'مقابل مشتلة فرطاس، بوفاريك، البليدة',
      heroImgAlt: 'استقبال مشرق وحديث في عيادة فاميلي كلينيك ببوفاريك',
      introKicker: 'عن العيادة',
      introTitle: 'طب عائلي قريب يضع راحتكم أولاً',
      introP1:
        'في قلب بوفاريك، تضع العيادة الطبية للدكتور مسعد — فاميلي كلينيك — علاقة الثقة في صميم كل استشارة طبية. نرافق المرضى من جميع الأعمار في بيئة مطمئنة ونظيفة وسهلة الوصول.',
      introP2:
        'تم تصميم كل زيارة لتمنحكم وقت الاستماع اللازم، وشروحات واضحة، وتوجيهاً ملائماً لاحتياجاتكم الصحية اليومية.',
      introLink: 'تعرّف على العيادة والدكتور مسعد',
      introImgAlt: 'استشارة طبية عائلية في عيادة الدكتور مسعد',
      servicesKicker: 'الخدمات الطبية',
      servicesTitle: 'نظرة عامة على خدماتنا',
      servicesSubtitle:
        'استشارات منظمة لتلبية الاحتياجات الصحية الشائعة للعائلة. تبقى الخانات غير المؤكدة قابلة للتعديل حسب معطيات العيادة.',
      servicesAll: 'عرض جميع الخدمات',
      servicesAllMobile: 'عرض الكل',
      servicesCards: [
        {
          title: 'استشارة الطب العائلي',
          subtitle: 'البالغون والأطفال وكبار السن',
          description:
            'تقييم سريري دقيق، استماع للأعراض ومرافقة طبية مخصصة لجميع أفراد العائلة.',
        },
        {
          title: 'المتابعة الطبية والوقاية',
          subtitle: 'الفحوصات والتوجيه الصحي',
          description:
            'مراقبة منتظمة، متابعة الحالة الصحية العامة وتوجيه منسق عند الحاجة إلى فحوصات إضافية.',
        },
        {
          title: 'خدمة إضافية (قيد التأكيد)',
          subtitle: 'محتوى قابل للتعديل من العيادة',
          description:
            'مساحة مخصصة لخدمة أو إجراء طبي محدد يتم تأكيده لاحقاً من طرف عيادة الدكتور مسعد.',
        },
      ],
      whyKicker: 'التزامنا',
      whyTitle: 'لماذا تختارون فاميلي كلينيك',
      whyCards: [
        {
          title: 'استقبال عائلي',
          description: 'عناية لطيفة وملائمة للأطفال والآباء وكبار السن.',
        },
        {
          title: 'وضوح وثقة',
          description: 'تواصل بسيط وشفاف لفهم كل توصية طبية بوضوح.',
        },
        {
          title: 'موقع سهل في بوفاريك',
          description: 'تقع العيادة مقابل مشتلة فرطاس، معلم مركزي ومريح في البليدة.',
        },
        {
          title: 'تواصل مباشر',
          description: 'اتصال سريع عبر الهاتف أو واتساب أو استمارة المواعيد عبر الإنترنت.',
        },
      ],
      ctaKicker: 'المواعيد',
      ctaTitle: 'هل تحتاجون إلى استشارة طبية لكم أو لأحد أفراد أسرتكم؟',
      ctaDesc:
        'أرسلوا طلب الموعد عبر الإنترنت في أقل من دقيقة. سيتصل بكم فريق الاستقبال لتأكيد توقيت الاستشارة.',
      ctaBtn: 'طلب موعد الآن',
      ctaWhatsapp: 'واتساب',
      locTitle: 'معلومات عملية',
      addressLabel: 'العنوان',
      addressFull: 'مقابل مشتلة فرطاس، بوفاريك، البليدة، الجزائر',
      phoneLabel: 'الهاتف وواتساب',
      hoursLabel: 'أوقات العمل',
      hoursValue: 'الأوقات قيد التأكيد من العيادة (محتوى قابل للتعديل)',
      locLink: 'عرض الخريطة والتواصل معنا',
    },
    services: {
      kicker: 'العيادة الطبية للدكتور مسعد',
      title: 'الخدمات الطبية',
      desc: 'تعرّفوا على تنظيم الاستشارات الطبية في عيادة فاميلي كلينيك. الخانات المشار إليها بعبارة «قيد التأكيد» هي مساحات قابلة للتعديل لاستكمالها من طرف العيادة.',
      cards: [
        {
          id: 'family',
          icon: 'stethoscope',
          title: 'استشارة طبية عائلية',
          subtitle: 'استقبال عام · جميع الأعمار',
          description:
            'رعاية دقيقة للمشكلات الصحية اليومية، مع الاستماع للمريض ومرافقة مناسبة لكل فئة عمرية.',
          actionLabel: 'طلب هذه الاستشارة',
          consultationValue: 'Consultation médicale familiale',
        },
        {
          id: 'prevention',
          icon: 'monitoring',
          title: 'متابعة منتظمة ووقاية',
          subtitle: 'فحوصات صحية ونصائح',
          description:
            'مرافقة مستمرة، مراقبة المؤشرات الحيوية ونصائح عملية للوقاية والحفاظ على صحتكم.',
          actionLabel: 'تخطيط متابعة',
          consultationValue: 'Suivi médical & prévention',
        },
        {
          id: 'orientation',
          icon: 'medical_information',
          title: 'التوجيه وتنسيق الرعاية',
          subtitle: 'مسار العلاج',
          description:
            'نصائح للتوجيه الطبي وتنسيق الفحوصات أو الإحالة للأخصائيين عندما تستدعي حالتكم ذلك.',
          actionLabel: 'تواصل معنا',
          consultationValue: 'Orientation & bilan de santé',
        },
        {
          id: 'placeholder-1',
          icon: 'edit_note',
          title: 'خدمة طبية 01 (قيد التأكيد)',
          subtitle: 'محتوى قابل للتعديل',
          description: 'وصف قابل للتعديل مخصص لخدمة أو فحص طبي يتم تأكيده من عيادة الدكتور مسعد.',
          isPlaceholder: true,
          placeholderFooter: 'مساحة جاهزة للتعديل',
        },
        {
          id: 'placeholder-2',
          icon: 'edit_note',
          title: 'خدمة طبية 02 (قيد التأكيد)',
          subtitle: 'محتوى قابل للتعديل',
          description: 'وصف قابل للتعديل مخصص لخدمة إضافية يتم اعتمادها من طرف العيادة.',
          isPlaceholder: true,
          placeholderFooter: 'مساحة جاهزة للتعديل',
        },
        {
          id: 'placeholder-3',
          icon: 'edit_note',
          title: 'خدمة طبية 03 (قيد التأكيد)',
          subtitle: 'محتوى قابل للتعديل',
          description: 'وصف قابل للتعديل مخصص للمعلومات العملية أو الخدمات الطبية المعتمدة من العيادة.',
          isPlaceholder: true,
          placeholderFooter: 'مساحة جاهزة للتعديل',
        },
      ],
      bottomCtaTitle: 'هل ترغبون في التحقق من توفر موعد للاستشارة؟',
      bottomCtaDesc: 'تواصلوا مباشرة مع الاستقبال أو أرسلوا طلبكم عبر الإنترنت.',
      bottomCtaBtn: 'طلب موعد طبي',
    },
    about: {
      kicker: 'عن العيادة',
      title: 'فاميلي كلينيك — العيادة الطبية للدكتور مسعد',
      desc: 'تقع عيادة فاميلي كلينيك في بوفاريك (البليدة)، وقد صُممت لتكون فضاءً طبياً دافئاً وقريباً مخصصاً لمرافقة العائلات.',
      docRole: 'طبيب العيادة',
      docName: 'الدكتور مسعد',
      docBio:
        'يستقبلكم الدكتور مسعد في عيادة فاميلي كلينيك بنهج إنساني يرتكز على حسن الاستماع، احترام المريض ووضوح التوجيهات الطبية.',
      docQualificationsTitle: 'المسار والشهادات (محتوى قابل للتعديل)',
      docQualificationsDesc:
        'مساحة مخصصة لعرض الشهادات والتكوينات والخبرات المهنية للدكتور مسعد وفق المعلومات الرسمية للعيادة.',
      docCta: 'طلب موعد طبي',
      docImgAlt: 'الدكتور مسعد — العيادة الطبية فاميلي كلينيك ببوفاريك',
      philKicker: 'فلسفتنا الطبية',
      philTitle: 'ممارسة طبية تقوم على الاستماع والثقة',
      philCards: [
        {
          icon: 'hearing',
          title: 'استماع دقيق',
          description: 'منح الوقت الكافي لفهم انشغالات كل مريض وأفراد عائلته.',
        },
        {
          icon: 'handshake',
          title: 'علاقة قريبة',
          description: 'مرافقة مستمرة لعائلات بوفاريك وضواحيها ببساطة وتوافر دائم.',
        },
        {
          icon: 'clean_hands',
          title: 'صرامة ونظافة',
          description: 'عيادة مرتبة تحترم معايير الاستقبال والنظافة لراحتكم واطمئنانكم.',
        },
      ],
      envKicker: 'البيئة المهنية',
      envTitle: 'فضاء هادئ ومشرق ومريح',
      envDesc:
        'تم تهيئة فضاءات العيادة الطبية للدكتور مسعد لتوفير الراحة والخصوصية وسهولة الوصول منذ لحظة وصولكم، مقابل مشتلة فرطاس في بوفاريك.',
      envLink: 'عرض العنوان ومسار الوصول',
      envImgAlt: 'قاعة الاستشارة والاستقبال الحديثة في فاميلي كلينيك',
    },
    appointment: {
      kicker: 'حجز موعد',
      title: 'طلب موعد طبي',
      desc: 'يرجى ملء هذا النموذج بمعلوماتكم. سيتصل بكم فريق الاستقبال لتأكيد موعد الاستشارة.',
      fName: 'اسم ولقب المريض *',
      fNamePlaceholder: 'مثال: أمين بن علي',
      fPhone: 'رقم الهاتف *',
      fPhonePlaceholder: '+213 5XX XX XX XX',
      fConsult: 'نوع الاستشارة المطلوبة *',
      fConsultOptions: [
        'استشارة طبية عائلية',
        'متابعة طبية ووقاية',
        'توجيه وفحص صحي',
        'طلب آخر (يُذكر في الرسالة)',
      ],
      fDate: 'التاريخ المفضل *',
      fMsg: 'رسالة إضافية',
      fMsgPlaceholder: 'اذكروا أوقاتكم المناسبة أو أي معلومة مفيدة للاستقبال...',
      fPrivacy: 'تبقى معلوماتكم سرية وتُستخدم فقط لتنظيم استقبالكم.',
      fSubmit: 'إرسال الطلب',
      fError: 'يرجى إدخال الاسم ورقم الهاتف والتاريخ المفضل.',
      confTitle: 'تم تسجيل طلب الموعد بنجاح',
      confSubtitle: 'العيادة الطبية للدكتور مسعد — بوفاريك',
      confDesc:
        'شكراً لثقتكم. تم استلام طلبكم بنجاح، وسيتصل بكم فريقنا عبر الهاتف على الرقم المذكور لتأكيد ساعة الموعد.',
      confPatient: 'المريض',
      confPhone: 'الهاتف',
      confConsult: 'الاستشارة',
      confDate: 'التاريخ المفضل',
      confAnother: 'تقديم طلب آخر',
      confBackHome: 'العودة إلى الرئيسية',
      directTitle: 'تواصل مباشر',
      directDesc: 'للحالات المستعجلة أو للتواصل المباشر مع الاستقبال، استخدموا البيانات أدناه.',
      callAction: 'اتصال',
      whatsappTitle: 'واتساب فاميلي كلينيك',
      whatsappAction: 'مراسلة',
      addressTitle: 'عنوان العيادة',
      addressValue: 'مقابل مشتلة فرطاس، بوفاريك، البليدة، الجزائر',
      hoursNote: 'أوقات العمل: قيد التأكيد من العيادة (قابلة للتعديل).',
    },
    contact: {
      kicker: 'الموقع والاتصال',
      title: 'الاتصال والموقع',
      desc: 'تجدون العيادة الطبية للدكتور مسعد في بوفاريك، تواصلوا معنا عبر الهاتف أو واتساب أو اطلبوا موعداً.',
      addressTitle: 'عنوان العيادة',
      addressValue: 'مقابل مشتلة فرطاس، بوفاريك، البليدة، الجزائر',
      phoneTitle: 'الهاتف وواتساب',
      callBtn: 'اتصال',
      whatsappBtn: 'واتساب',
      hoursTitle: 'أوقات العمل',
      hoursMain: 'الأوقات قيد التأكيد من العيادة (مساحة قابلة للتعديل).',
      hoursSub: 'يرجى الاتصال بالرقم +213 560 19 41 29 قبل التنقل للتأكد من التوافر.',
      mapTitle: 'الموقع على خرائط غوغل',
      mapBadge: 'بوفاريك · البليدة',
      mapLandmark: 'المعلم: مقابل مشتلة فرطاس، بوفاريك، ولاية البليدة، الجزائر.',
      mapClinicName: 'فاميلي كلينيك — العيادة الطبية للدكتور مسعد',
      mapAddress: 'مقابل مشتلة فرطاس، بوفاريك، البليدة، الجزائر',
      mapBtn: 'فتح في خرائط غوغل',
    },
  },
  en: {
    dir: 'ltr',
    pageTitles: {
      home: 'Home — Family Clinic | Dr Messad Medical Clinic',
      services: 'Medical Services — Family Clinic | Dr Messad Medical Clinic',
      about: 'About — Family Clinic | Dr Messad Medical Clinic',
      appointment: 'Appointment Request — Family Clinic | Dr Messad Medical Clinic',
      contact: 'Contact & Location — Family Clinic | Dr Messad Medical Clinic',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      cta: 'Appointment',
      ctaMobile: 'Request an appointment',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Select language',
      brandAlt: 'Family Clinic — Dr Messad Medical Clinic',
    },
    footer: {
      description:
        'Dr Messad Medical Clinic — Family Clinic. Accessible community healthcare in a welcoming setting in Boufarik, Blida.',
      navTitle: 'Navigation',
      navLinks: {
        home: 'Home',
        services: 'Medical Services',
        appointment: 'Appointment Request',
        about: 'About the Clinic',
        contact: 'Contact',
      },
      contactTitle: 'Contact',
      address: 'Opposite Pepiniere Fertas, Boufarik, Blida, Algeria',
      whatsappCta: 'Message on WhatsApp',
      copyright: '© 2026 Family Clinic — Dr Messad Medical Clinic. All rights reserved.',
      locationShort: 'Boufarik, Blida, Algeria',
    },
    home: {
      heroBadge: 'Dr Messad Medical Clinic · Boufarik, Blida',
      heroBadgeMobile: 'Dr Messad Clinic · Boufarik',
      heroTitle: 'Attentive, accessible healthcare for your entire family',
      heroSubtitle:
        'Family Clinic welcomes you in Boufarik in a calm, welcoming, and modern setting with attentive care for every member of your household.',
      heroCtaPrimary: 'Request an appointment',
      heroCtaSecondary: 'Explore our services',
      heroWhatsapp: 'Message on WhatsApp',
      infoAddress: 'Opposite Pepiniere Fertas, Boufarik, Blida',
      heroImgAlt: 'Bright, modern reception at Family Clinic in Boufarik',
      introKicker: 'About the clinic',
      introTitle: 'Accessible healthcare centered on your family',
      introP1:
        'In the heart of Boufarik, Dr Messad Medical Clinic — Family Clinic — places trust at the center of every consultation. We support patients of all ages in a reassuring, clean, and accessible environment.',
      introP2:
        'Every visit is designed to give you unhurried listening, clear medical explanations, and practical guidance tailored to your everyday health needs.',
      introLink: 'Discover the clinic and Dr Messad',
      introImgAlt: 'Family medical consultation at Dr Messad Clinic',
      servicesKicker: 'Medical services',
      servicesTitle: 'Overview of medical services',
      servicesSubtitle:
        'Structured consultations designed for everyday family health needs. Unconfirmed items remain editable placeholders for the clinic.',
      servicesAll: 'View all services',
      servicesAllMobile: 'View all',
      servicesCards: [
        {
          title: 'Family medicine consultation',
          subtitle: 'Adults, children & seniors',
          description:
            'Careful clinical evaluation, attentive listening, and personalized medical support for the whole family.',
        },
        {
          title: 'Medical follow-up & prevention',
          subtitle: 'Check-ups & health guidance',
          description:
            'Regular monitoring, general health checks, and coordinated referral whenever additional testing is needed.',
        },
        {
          title: 'Additional service (to be confirmed)',
          subtitle: 'Editable clinic placeholder',
          description:
            'Reserved slot for a specific medical service or procedure to be confirmed later by Dr Messad Clinic.',
        },
      ],
      whyKicker: 'Our commitment',
      whyTitle: 'Why choose Family Clinic',
      whyCards: [
        {
          title: 'Family-friendly care',
          description: 'Warm, attentive care tailored for children, parents, and older adults.',
        },
        {
          title: 'Clarity & trust',
          description: 'Clear, transparent conversations so you understand every recommendation.',
        },
        {
          title: 'Easy access in Boufarik',
          description: 'Located opposite Pepiniere Fertas, a central and convenient landmark in Blida.',
        },
        {
          title: 'Direct contact',
          description: 'Fast contact by phone, WhatsApp, or online appointment request.',
        },
      ],
      ctaKicker: 'Appointments',
      ctaTitle: 'Need a consultation for yourself or a loved one?',
      ctaDesc:
        'Send your appointment request online in under a minute. Our reception team will call back to confirm your time slot.',
      ctaBtn: 'Request an appointment',
      ctaWhatsapp: 'WhatsApp',
      locTitle: 'Practical information',
      addressLabel: 'Address',
      addressFull: 'Opposite Pepiniere Fertas, Boufarik, Blida, Algeria',
      phoneLabel: 'Phone & WhatsApp',
      hoursLabel: 'Opening hours',
      hoursValue: 'Hours to be confirmed by the clinic (editable content)',
      locLink: 'View map & contact us',
    },
    services: {
      kicker: 'Dr Messad Medical Clinic',
      title: 'Medical Services',
      desc: 'Explore how consultations are organized at Family Clinic. Items marked to be confirmed are editable placeholders ready for clinic details.',
      cards: [
        {
          id: 'family',
          icon: 'stethoscope',
          title: 'Family medical consultation',
          subtitle: 'General care · All ages',
          description:
            'Attentive care for everyday health concerns, patient listening, and tailored guidance for every age group.',
          actionLabel: 'Request this consultation',
          consultationValue: 'Consultation médicale familiale',
        },
        {
          id: 'prevention',
          icon: 'monitoring',
          title: 'Regular follow-up & prevention',
          subtitle: 'Health check-ups & advice',
          description:
            'Ongoing care, vital sign monitoring, and practical preventive advice to support long-term wellbeing.',
          actionLabel: 'Schedule a follow-up',
          consultationValue: 'Suivi médical & prévention',
        },
        {
          id: 'orientation',
          icon: 'medical_information',
          title: 'Guidance & care coordination',
          subtitle: 'Care pathway',
          description:
            'Medical orientation advice and coordination with diagnostic tests or specialists whenever required.',
          actionLabel: 'Get in touch',
          consultationValue: 'Orientation & bilan de santé',
        },
        {
          id: 'placeholder-1',
          icon: 'edit_note',
          title: 'Medical service 01 (to confirm)',
          subtitle: 'Editable content',
          description:
            'Editable description reserved for a medical service or procedure confirmed by Dr Messad Clinic.',
          isPlaceholder: true,
          placeholderFooter: 'Slot ready to edit',
        },
        {
          id: 'placeholder-2',
          icon: 'edit_note',
          title: 'Medical service 02 (to confirm)',
          subtitle: 'Editable content',
          description:
            'Editable description reserved for an additional service confirmed by the clinic.',
          isPlaceholder: true,
          placeholderFooter: 'Slot ready to edit',
        },
        {
          id: 'placeholder-3',
          icon: 'edit_note',
          title: 'Medical service 03 (to confirm)',
          subtitle: 'Editable content',
          description:
            'Editable description reserved for practical information or medical acts validated by the clinic.',
          isPlaceholder: true,
          placeholderFooter: 'Slot ready to edit',
        },
      ],
      bottomCtaTitle: 'Would you like to check consultation availability?',
      bottomCtaDesc: 'Contact reception directly or submit your appointment request online.',
      bottomCtaBtn: 'Request an appointment',
    },
    about: {
      kicker: 'About the clinic',
      title: 'Family Clinic — Dr Messad Medical Practice',
      desc: 'Located in Boufarik (Blida), Family Clinic is designed as a welcoming, accessible, and attentive medical practice dedicated to families.',
      docRole: 'Clinic Physician',
      docName: 'Dr Messad',
      docBio:
        'Dr Messad welcomes you at Family Clinic with a human-centered approach grounded in attentive listening, patient respect, and clear communication.',
      docQualificationsTitle: 'Background & qualifications (editable content)',
      docQualificationsDesc:
        'Reserved section to present Dr Messad’s degrees, training, and clinical experience as officially confirmed by the practice.',
      docCta: 'Request an appointment',
      docImgAlt: 'Dr Messad — Family Clinic Medical Practice in Boufarik',
      philKicker: 'Our medical philosophy',
      philTitle: 'A practice guided by listening and trust',
      philCards: [
        {
          icon: 'hearing',
          title: 'Attentive listening',
          description: 'Taking the time needed to understand the concerns of each patient and their family.',
        },
        {
          icon: 'handshake',
          title: 'Close care relationship',
          description:
            'Providing dependable, ongoing care for families in Boufarik and nearby communities.',
        },
        {
          icon: 'clean_hands',
          title: 'Rigor & hygiene',
          description:
            'A well-kept practice adhering to high standards of cleanliness and welcoming care.',
        },
      ],
      envKicker: 'Professional environment',
      envTitle: 'A calm, bright, and welcoming space',
      envDesc:
        'Dr Messad Medical Clinic is arranged to offer comfort, privacy, and easy access from the moment you arrive, opposite Pepiniere Fertas in Boufarik.',
      envLink: 'View address & directions',
      envImgAlt: 'Modern consultation room and reception area at Family Clinic',
    },
    appointment: {
      kicker: 'Appointments',
      title: 'Request an appointment',
      desc: 'Fill in your details below. Our reception desk will call you back to confirm your consultation slot.',
      fName: 'Patient full name *',
      fNamePlaceholder: 'e.g. Amine Benali',
      fPhone: 'Phone number *',
      fPhonePlaceholder: '+213 5XX XX XX XX',
      fConsult: 'Requested consultation *',
      fConsultOptions: [
        'Family medical consultation',
        'Medical follow-up & prevention',
        'Guidance & health check-up',
        'Other request (please specify)',
      ],
      fDate: 'Preferred date *',
      fMsg: 'Additional message',
      fMsgPlaceholder: 'Share your availability or any helpful details for our reception desk...',
      fPrivacy: 'Your information remains confidential and is used solely to organize your visit.',
      fSubmit: 'Send request',
      fError: 'Please enter your name, phone number, and a preferred date.',
      confTitle: 'Appointment request recorded',
      confSubtitle: 'Dr Messad Medical Clinic — Boufarik',
      confDesc:
        'Thank you for your trust. Your request has been received. Our team will call the phone number provided to confirm your appointment time.',
      confPatient: 'Patient',
      confPhone: 'Phone',
      confConsult: 'Consultation',
      confDate: 'Preferred date',
      confAnother: 'Make another request',
      confBackHome: 'Back to home',
      directTitle: 'Direct contact',
      directDesc: 'For urgent requests or to reach reception directly, use our contact details below.',
      callAction: 'Call',
      whatsappTitle: 'WhatsApp Family Clinic',
      whatsappAction: 'Message',
      addressTitle: 'Clinic address',
      addressValue: 'Opposite Pepiniere Fertas, Boufarik, Blida, Algeria',
      hoursNote: 'Opening hours: to be confirmed by the clinic (editable).',
    },
    contact: {
      kicker: 'Find & reach us',
      title: 'Contact & Location',
      desc: 'Find Dr Messad Medical Clinic in Boufarik, reach us by phone or WhatsApp, or schedule your visit.',
      addressTitle: 'Clinic address',
      addressValue: 'Opposite Pepiniere Fertas, Boufarik, Blida, Algeria',
      phoneTitle: 'Phone & WhatsApp',
      callBtn: 'Call',
      whatsappBtn: 'WhatsApp',
      hoursTitle: 'Opening hours',
      hoursMain: 'Hours to be confirmed by the clinic (editable placeholder).',
      hoursSub: 'Call +213 560 19 41 29 before visiting to confirm availability.',
      mapTitle: 'Google Maps Location',
      mapBadge: 'Boufarik · Blida',
      mapLandmark: 'Landmark: Opposite Pepiniere Fertas, Boufarik, Blida Province, Algeria.',
      mapClinicName: 'Family Clinic — Dr Messad Medical Clinic',
      mapAddress: 'Opposite Pepiniere Fertas, Boufarik, Blida, Algeria',
      mapBtn: 'Open in Google Maps',
    },
  },
};
