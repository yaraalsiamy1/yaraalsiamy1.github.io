const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Eye,
  FileText,
  GitBranch,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sprout,
  Workflow,
  type LucideIcon,
} from 'lucide-react';



export const profile = {
  name: 'Yara Ismail Alsiamy',
  nameAr: 'يـارا إسماعيل السيامي',

  achievementBadges: [
    { text: 'First Class Honors', textAr: 'مرتبة الشرف الأولى', icon: 'ShieldCheck' },
    { text: 'First AI Graduating Cohort', textAr: 'خريجة الدفعة الأولى بالذكاء الاصطناعي', icon: 'GraduationCap' },
    { text: 'Real Greenhouse AI Deployment', textAr: 'تطبيق وتدشين الذكاء الاصطناعي ميدانياً', icon: 'Sprout' },
    { text: 'Nusuk Platform Business Analyst', textAr: 'تحليل الأعمال — منصة بطاقة نسك الوطنية', icon: 'Briefcase' },
  ],
  statement:
    'Building AI systems that move beyond research into real-world deployment—from Computer Vision and NLP to Digital Twin applications validated in real environments.',
  statementAr:
    'أبني أنظمة ذكاء اصطناعي تتجاوز مرحلة البحث إلى التطبيق الواقعي، بدءًا من الرؤية الحاسوبية ومعالجة اللغات الطبيعية، وصولًا إلى تطبيقات التوأم الرقمي التي تم اختبارها والتحقق من فعاليتها في بيئات حقيقية.',

  email: 'yara.alsiamy@gmail.com',
  phone: '+966 534303484',
  location: 'Makkah, Saudi Arabia',
  locationAr: 'مكة المكرمة، المملكة العربية السعودية',
  linkedin: 'https://www.linkedin.com/in/yara-alsiamy',
  github: 'https://github.com/yaraalsiamy1',
  cvUrl: `${BASE_PATH}/documents/Yara_Alsiamy_CV.pdf`,
};

export const stats = [
  {
    icon: Award,
    title: 'First Place Winner',
    titleAr: 'الحصول على المركز الأول',
    subtitle: 'Hajj Hackathon & Injaz 2026 Exhibition',
    subtitleAr: 'هاكاثون الحج · معرض إنجاز 2026',
    badges: [
      { en: 'Hajj Hackathon', ar: 'هاكاثون الحج' },
      { en: 'Injaz 2026 Exhibition', ar: 'معرض إنجاز 2026' },
    ],
    href: '#awards',
  },
  {
    icon: GraduationCap,
    title: 'First AI Cohort & First Class Honors',
    titleAr: 'الدفعة الأولى ومرتبة الشرف الأولى',
    subtitle: 'Umm Al-Qura University — B.Sc. in AI',
    subtitleAr: 'جامعة أم القرى — بكالوريوس الذكاء الاصطناعي',
    href: '#about',
  },
  {
    icon: Briefcase,
    title: 'National Government Project',
    titleAr: 'مشروع حكومي وطني',
    subtitle: 'Business Analyst Intern — Nusuk Card Platform (Hajj 1446)',
    subtitleAr: 'متدربة تحليل أعمال — مشروع بطاقة نسك (حج 1446)',
    href: '#experience',
  },
];




export const navLinks = [
  { label: 'Home', labelAr: 'الرئيسية', href: '#home' },
  { label: 'About', labelAr: 'عن يارا', href: '#about' },
  { label: 'Experience', labelAr: 'الخبرة المهنية', href: '#experience' },
  { label: 'Projects', labelAr: 'المشاريع', href: '#projects' },
  { label: 'Awards', labelAr: 'الإنجازات والجوائز', href: '#awards' },
  { label: 'Recommendations', labelAr: 'التوصيات', href: '#recommendations' },
  { label: 'Contact', labelAr: 'تواصل معي', href: '#contact' },
];



export const about = {
  heading: 'Turning AI research into real-world solutions.',
  headingAr: 'تحويل أبحاث الذكاء الاصطناعي إلى حلول واقعية.',
  story:
    'As a graduate of the pioneering first Artificial Intelligence cohort at Umm Al-Qura University, I graduated with First Class Honors while developing a strong foundation in Machine Learning, Computer Vision, Natural Language Processing, and Digital Twin Systems. I enjoy transforming AI research into practical solutions that solve real-world problems. Throughout my academic journey, I focused on designing intelligent systems that combine machine learning with scalable software engineering and real-world deployment.',
  storyAr:
    'تخرجت بمرتبة الشرف الأولى ضمن الدفعة الأولى لتخصص الذكاء الاصطناعي في جامعة أم القرى. وخلال رحلتي الأكاديمية، ركزت على تطوير أنظمة ذكاء اصطناعي تعالج مشكلات واقعية، انطلاقًا من إيماني بأن قيمة البحث العلمي تتحقق عندما يتحول إلى تطبيقات عملية تُحدث أثرًا حقيقيًا.',
  storyDetail:
    'My experience extends beyond academic research through my Business Analyst internship on the national Nusuk Card Platform during Hajj 1446, where I participated in translating business requirements into operational digital solutions. Today, I am particularly interested in AI systems, Computer Vision, Digital Twins, IoT, and intelligent decision-support applications that create measurable impact.',
  storyDetailAr:
    'تمتد خبرتي إلى التعلم الآلي، والرؤية الحاسوبية، ومعالجة اللغات الطبيعية، وأنظمة التوأم الرقمي، وإنترنت الأشياء. وخلال مشروع تخرجي، نجحت في تطبيق نظام توأم رقمي مدعوم بالذكاء الاصطناعي داخل محمية خيار حقيقية، محققًا تحسينات ملموسة في كفاءة الري وترشيد استهلاك المياه والطاقة. كما عزز تدريبي كمحللة أعمال في منصة بطاقة نسك، وهو مشروع حكومي وطني، قدرتي على تحويل الأفكار التقنية إلى حلول برمجية قابلة للتطبيق على نطاق واسع.',
  expertise: [
    { label: 'Machine Learning', labelAr: 'التعلم الآلي (ML)', icon: Cpu },
    { label: 'Computer Vision', labelAr: 'الرؤية الحاسوبية (CV)', icon: Eye },
    { label: 'Natural Language Processing', labelAr: 'معالجة اللغات الطبيعية (NLP)', icon: Layers },
    { label: 'Digital Twin Systems', labelAr: 'أنظمة التوأم الرقمي', icon: GitBranch },
    { label: 'Internet of Things (IoT)', labelAr: 'إنترنت الأشياء (IoT)', icon: Database },
    { label: 'Business Analysis', labelAr: 'تحليل الأعمال', icon: Briefcase },
    { label: 'React.js', labelAr: 'React.js', icon: Code2 },
    { label: 'PostgreSQL', labelAr: 'PostgreSQL', icon: Database },
  ],
};




export interface ExperienceItem {
  title: string;
  titleAr: string;
  company: string;
  companyAr: string;
  subtitle: string;
  subtitleAr: string;
  period: string;
  periodAr: string;
  location: string;
  locationAr: string;
  description: string;
  descriptionAr: string;
  bullets: string[];
  bulletsAr: string[];
  skills: string[];
  skillsAr: string[];
  icon: LucideIcon;
}

export const experienceData: ExperienceItem = {
  title: 'Business Analyst Intern - Nusuk Card project',
  titleAr: 'متدربة تحليل أعمال - مشروع بطاقة نسك',

  company: 'Experts Vision Consulting (EVC)',
  companyAr: 'شركة رؤية الخبراء الاستشارية (EVC)',
  subtitle: 'National Nusuk Card Platform',
  subtitleAr: 'منصة بطاقة نسك',
  period: 'Mar – Jul 2025 (Hajj 1446 Season)',
  periodAr: 'مارس – يوليو 2025 (موسم حج 1446هـ)',
  location: 'Makkah, Saudi Arabia',
  locationAr: 'مكة المكرمة، المملكة العربية السعودية',
  description:
    'Completed a Business Analyst Internship during the Hajj 1446 season on the National Nusuk Card Platform under Experts Vision Consulting (EVC), contributing to one of Saudi Arabia\'s national digital initiatives serving pilgrims. Supported business requirements analysis, technical documentation, user guide development, system testing, and cross-functional collaboration to help deliver reliable digital services during one of the world\'s largest annual events.',

  descriptionAr:
    'عملت كمتدربة تحليل أعمال ضمن فريق مشروع بطاقة نسك الوطنية خلال موسم حج 1446 تحت مظلة شركة رؤية الخبراء الاستشارية (EVC)، للمساهمة في أحد المشاريع الرقمية الوطنية الهادفة إلى خدمة ضيوف الرحمن. شاركت في تحليل المتطلبات، توثيقها، إعداد أدلة المستخدم، اختبار النظام، والتعاون مع فرق العمل لضمان تقديم خدمات رقمية عالية الجودة.',
  bullets: [
    'Gathered and analyzed business requirements.',
    'Prepared BRD, SRS, and Use Case documentation.',
    'Created user manuals to improve user adoption.',
    'Participated in system testing and feature validation.',
    'Supported data validation and operational workflows.',
    'Collaborated with cross-functional teams throughout Hajj operations.',
  ],
  bulletsAr: [
    'جمع وتحليل متطلبات العمل.',
    'إعداد وثائق BRD وSRS وUse Cases.',
    'إعداد أدلة المستخدم وتحسين تجربة الاستخدام.',
    'المشاركة في اختبار النظام والتحقق من الوظائف.',
    'المساهمة في التحقق من البيانات ودعم سير العمليات.',
    'التعاون مع فرق متعددة خلال موسم الحج.',
  ],
  skills: [
    'BRD',
    'SRS',
    'Use Cases',
    'User Manuals',
    'System Testing',
    'Requirements Analysis',
  ],
  skillsAr: [
    'BRD',
    'SRS',
    'Use Cases',
    'User Manuals',
    'System Testing',
    'Requirements Analysis',
  ],
  icon: Briefcase,
};

export interface AwardItem {
  id: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  description: string;
  descriptionAr: string;
  icon: LucideIcon;
  images?: string[];
}

export const awardsData: AwardItem[] = [
  {
    id: 'award-1',
    title: '1st Place – Best Artificial Intelligence Graduation Project',
    titleAr: 'المركز الأول – أفضل مشروع تخرج في تخصص الذكاء الاصطناعي',
    subtitle: 'Injaz 2026 Exhibition – Umm Al-Qura University',
    subtitleAr: 'معرض إنجاز 2026 – كلية الحاسبات، جامعة أم القرى',
    description: 'Awarded 1st Place for developing Warif, an AI- and IoT-powered Digital Twin system for smart greenhouse management, successfully deployed and validated in a real cucumber greenhouse.',
    descriptionAr: 'حصل مشروع وارِف على المركز الأول كأفضل مشروع تخرج في تخصص الذكاء الاصطناعي، وذلك لتطوير نظام توأم رقمي مدعوم بالذكاء الاصطناعي وإنترنت الأشياء، تم تطبيقه والتحقق من فعاليته في محمية خيار حقيقية.',
    icon: Award,
    images: [`${BASE_PATH}/images/grad_project_1.jpg`, `${BASE_PATH}/images/grad_project_2.png`],
  },


  {
    id: 'award-2',
    title: '1st Place — Health & Security Hackathon for Hajj',
    titleAr: 'المركز الأول — هاكاثون الصحة والأمن في الحج',
    subtitle: 'General Department of Medical Services, Ministry of Interior · Jun 2024',
    subtitleAr: 'الخدمات الطبية بوزارة الداخلية · يونيو 2024',
    description: 'Awarded 1st Place in the Health & Security Hackathon for Hajj, organized by the General Department of Medical Services at the Ministry of Interior, for developing an AI-driven infrastructure that supports the health and safety of pilgrims and security personnel during Hajj. Honored by His Royal Highness Prince Abdulaziz bin Saud bin Naif Al Saud, Minister of Interior.',
    descriptionAr: 'حصلت على المركز الأول في هاكاثون الصحة والأمن في الحج، الذي نظمته الإدارة العامة للخدمات الطبية بوزارة الداخلية، لتصميم بنية تحتية تسهم في تعزيز صحة وسلامة ضيوف الرحمن ورجال الأمن باستخدام تقنيات الذكاء الاصطناعي. وتشرفت بالتكريم من صاحب السمو الملكي الأمير عبدالعزيز بن سعود بن نايف آل سعود، وزير الداخلية.',
    icon: Award,
    images: [`${BASE_PATH}/images/hajj_hackathon_1.jpg`, `${BASE_PATH}/images/hajj_hackathon_2.jpg`],
  },
];





export const featuredProject = {
  name: 'Warif',
  nameAr: 'وارِف',
  tagline: 'AI Digital Twin for Smart Farms',
  taglineAr: 'نظام توأم رقمي لإدارة المحميات الزراعية',
  badges: [
    { text: 'Graduation Project', textAr: 'مشروع التخرج' },
    { text: '1st Place Winner — Injaz 2026', textAr: 'المركز الأول — معرض إنجاز 2026' },
    { text: 'Deployed in a Real Greenhouse', textAr: 'تم تطبيقه وتشغيله في محمية حقيقية' },
  ],
  overview:
    'Warif is an award-winning AI Digital Twin System developed as my graduation project at Umm Al-Qura University. The system combines IoT sensors, machine learning, real-time monitoring, and an AI decision engine to autonomously monitor greenhouse conditions, optimize irrigation, control connected devices, and provide intelligent recommendations. Warif was successfully deployed and validated in a real cucumber greenhouse, improving resource efficiency and supporting sustainable agriculture through data-driven decision-making.',
  overviewAr:
    'وارف هو نظام توأم رقمي ذكي حاصل على المركز الأول، تم تطويره كمشروع تخرجي من جامعة أم القرى. يجمع النظام بين إنترنت الأشياء، وتعلم الآلة، والمراقبة اللحظية، ومحرك لاتخاذ القرارات الذكية، لمراقبة البيئة الزراعية، وتحسين قرارات الري، والتحكم التلقائي في الأجهزة المتصلة، وتقديم تنبيهات وتوصيات مخصصة. تم تطبيق النظام بنجاح داخل محمية خيار حقيقية، حيث ساهم في رفع كفاءة استخدام الموارد ودعم الزراعة المستدامة من خلال قرارات مبنية على البيانات.',
  keyFeatures: [
    'Real-Time Greenhouse Monitoring',
    'AI Decision Engine',
    'IoT Sensor Integration',
    'Autonomous Irrigation & Climate Control',
    'Live Digital Twin Dashboard',
    'Anomaly Detection & Smart Alerts',
    'AI Agricultural Assistant',
    'Data-Driven Recommendations',
  ],
  keyFeaturesAr: [
    'مراقبة المحمية الزراعية لحظيًا',
    'محرك ذكي لاتخاذ القرارات',
    'تكامل مع حساسات إنترنت الأشياء',
    'التحكم التلقائي في أجهزة الري والمناخ',
    'لوحة تحكم حية',
    'تنبيهات ذكية والكشف عن الشذوذ',
    'مساعد زراعي مدعوم بالذكاء الاصطناعي',
    'توصيات مبنية على تحليل البيانات',
  ],
  problem:
    'Greenhouse farming in arid climates consumes significant water and energy. Farm operators lack real-time predictive insights into resource utilization, leading to reactive decisions and undetected resource waste.',
  problemAr:
    'تستهلك المحميات الزراعية في المناطق الجافة كميات ضخمة من المياه والكهرباء، ويفتقر المزارعون إلى رؤية تنبؤية لحظية لكيفية تدفق الموارد داخل البيت المحمي، مما يجعل القرارات ردود أفعال وتحدث الخسائر قبل اكتشافها.',
  solution:
    'Warif builds a continuous digital twin of the greenhouse: IoT environmental sensors stream data via the Tuya platform, time-series ML models predict water/energy demand, anomaly detection algorithms monitor climate health, and an AI Agricultural Assistant (Groq LLM) delivers instant recommendations.',
  solutionAr:
    'يبني وارِف توأماً رقمياً حياً للمحمية الزراعية: تتدفق قراءات الحساسات لحظياً عبر منصة Tuya، وتتنبأ نماذج تعلم الآلة بالاحتياج المائي والكهربائي، وتراقب خوارزميات رصد الشذوذ سلامة المحصول، ويوفر مساعد زراعي بالذكاء الاصطناعي التوليدي (Groq LLM) إجابات وتوصيات فورية.',
  architecture:
    'A robust multi-tier architecture: IoT Sensor Layer (Tuya API) ➔ Data Ingestion & Storage (PostgreSQL & FastAPI) ➔ AI Decision & Prediction Engine (TensorFlow & Scikit-learn) ➔ Groq LLM Assistant ➔ Web Digital Twin Dashboard (React/Next.js) & Feedback Control Loop.',
  architectureAr:
    'معمارية متكاملة: طبقة استيعاب البيانات والحساسات (منصة Tuya) ➔ معالجة البيانات وتخزينها (PostgreSQL & FastAPI) ➔ محرك التنبؤ والذكاء الاصطناعي (TensorFlow) ➔ مساعد الذكاء الاصطناعي التوليدي (Groq LLM) ➔ لوحة التحكم الرقمية (React/Next.js) ودورة التحكم الراجعة.',
  stack: [
    'Python',
    'TensorFlow',
    'FastAPI',
    'React & Next.js',
    'PostgreSQL',
    'Tuya Developer (IoT)',
    'Groq (LLM Assistant)',
    'Scikit-learn',
    'GitHub',
  ],
  workflow: [
    {
      step: 'Sense',
      stepAr: 'الاستشعار (Sense)',
      detail:
        'IoT sensors continuously capture soil moisture, temperature, humidity, and energy draw via Tuya platform.',
      detailAr: 'حساسات IoT تلتقط رطوبة التربة والحرارة والكهرباء بشكل متواصل عبر منصة Tuya.',
    },
    {
      step: 'Model',
      stepAr: 'النمذجة والتنبؤ (Model)',
      detail:
        'Time-series ML forecasting models predict near-term water/energy needs and detect microclimate anomalies.',
      detailAr: 'نماذج التنبؤ وتوقع السلاسل الزمنية تتنبأ بالاحتياج المائي والكهربائي القادم وترصد الشذوذ.',
    },
    {
      step: 'Twin',
      stepAr: 'التوأمة والمساعد (Twin)',
      detail:
        'The Digital Twin reconciles predictions with live greenhouse state while Groq LLM AI Assistant answers operator queries.',
      detailAr: 'التوأم الرقمي يطابق التوقعات بالواقع الحي، مع تقديم مساعد الذكاء الاصطناعي التوليدي إجابات وتنبيهات فورية.',
    },
    {
      step: 'Act',
      stepAr: 'التحكم والتأثير (Act)',
      detail:
        'Control loops deliver automated irrigation and climate pump commands, achieving 29.81% water reduction.',
      detailAr: 'خوارزمية التحكم تصدر أوامر ري دقيقة تمنع الهدر وتوفر 29.81% من المياه.',
    },
  ],
  metrics: [
    { value: '29.81%', label: 'Water Savings', labelAr: 'تخفيض استهلاك المياه الميداني' },
    { value: '35.00%', label: 'Energy Reduction', labelAr: 'توفير في استهلاك الطاقة' },
    { value: '41.00%', label: 'Irrigation Efficiency Improvement', labelAr: 'تحسين كفاءة الري الإجمالية' },
    { value: '596 L', label: 'Total Water Saved During Evaluation', labelAr: 'إجمالي المياه الموفرة في التقييم' },
  ],
  modelPerformance: [
    { value: '99.04%', label: 'Irrigation Prediction Accuracy', labelAr: 'دقة التنبؤ بالري' },
    { value: '99.98%', label: 'Classification ROC-AUC', labelAr: 'أداء نموذج التصنيف (ROC-AUC)' },
    { value: '98.92%', label: 'Anomaly Detection ROC-AUC', labelAr: 'دقة اكتشاف الشذوذ في البيانات' },
  ],
  features: [
    { name: 'Digital Twin Dashboard', nameAr: 'لوحة التوأم الرقمي المباشرة' },
    { name: 'Real-Time Monitoring', nameAr: 'المراقبة والاستشعار اللحظي' },
    { name: 'AI Prediction & Recommendation', nameAr: 'التنبؤ والتوصية بالذكاء الاصطناعي' },
    { name: 'Irrigation & Climate Control', nameAr: 'التحكم بالري والمناخ الميداني' },
    { name: 'Anomaly Detection', nameAr: 'اكتشاف ومراقبة الشذوذ البيئي' },
    { name: 'AI Agricultural Assistant (Groq LLM)', nameAr: 'المساعد الزراعي بالذكاء الاصطناعي التوليدي' },
  ],
  futureWork: [
    { text: 'High-Fidelity 3D Digital Twin', textAr: 'توأم رقمي ثلاثي الأبعاد عالي الدقة (3D Twin)' },
    { text: 'Plant Disease Detection', textAr: 'اكتشاف وتشخيص أمراض النباتات بالرؤية الحاسوبية' },
    { text: 'Multi-Crop Support', textAr: 'دعم محاصيل زراعية متعددة ومتنوعة' },
    { text: 'Multi-Greenhouse Deployment', textAr: 'التوسع والتطبيق في محميات زراعية متعددة' },
  ],
  deployment:
    'Deployed and validated in a real cucumber greenhouse using IoT sensors, irrigation pumps, and climate-control devices connected through Tuya developer platform. The AI engine successfully generated automated recommendations and controlled climate devices.',
  deploymentAr:
    'تم التطبيق والتحقق الميداني بنجاح في مزرعة خيار حقيقية باستخدام حساسات إنترنت الأشياء، مضخات الري، وأجهزة التحكم بالمناخ المربوطة عبر منصة Tuya Developer، وحقق محرك الذكاء الاصطناعي توصيات وأوامر تشغيلية ناجحة.',
  gallery: [
    { src: `${BASE_PATH}/images/warif_dashboard.jpg`, alt: 'Warif AI Digital Twin Dashboard System' },
  ],
  demoUrl: 'https://drive.google.com/drive/folders/1o4LyoaL2cis8r5yXtVh_Lwf_bjaNmeIg?usp=drive_link',
  githubUrl: 'https://github.com/yaraalsiamy1',
};


export interface ProjectItem {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  category: 'Computer Vision' | 'Generative AI' | 'NLP' | 'Digital Twin & IoT';
  technologies: string[];
  githubUrl: string;
  detailsUrl: string;
  date: string;
  dateAr: string;
  image: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Arabic Sign Language Recognition',
    titleAr: 'نظام التعرف على لغة الإشارة العربية',
    description:
      'A computer vision pipeline recognizing Arabic sign language gestures from live video streams and translating them into text.',
    descriptionAr:
      'نظام رؤية حاسوبية يتعرف على إشارات لغة الإشارة العربية من البث المباشر ويترجمها إلى نصوص فورية.',
    category: 'Computer Vision',
    technologies: ['OpenCV', 'MediaPipe', 'CNN', 'TensorFlow'],
    githubUrl: 'https://github.com/yaraalsiamy1',
    detailsUrl: '#',
    date: '2025',
    dateAr: '2025',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'proj-2',
    title: 'Traffic Vehicle Detection & Tracking',
    titleAr: 'نظام كشف وتتبع المركبات والمرور',
    description:
      'Real-time object detection and multi-object tracking pipeline for intelligent traffic monitoring and vehicle counting.',
    descriptionAr:
      'أنبوب كشف وتتبع أجسام متقدم لمراقبة المرور الذكية، لتصنيف وعد المركبات وتحديد مساراتها من الكاميرات الحية.',
    category: 'Computer Vision',
    technologies: ['YOLOv8', 'OpenCV', 'PyTorch', 'DeepSORT'],
    githubUrl: 'https://github.com/yaraalsiamy1',
    detailsUrl: '#',
    date: '2024',
    dateAr: '2024',
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'proj-3',
    title: 'Email Intent Classification NLP System',
    titleAr: 'نظام تصنيف نوايا البريد بالذكاء الاصطناعي',
    description:
      'An NLP classification system sorting inbound customer emails by intent and urgency, automatically routing inquiries.',
    descriptionAr:
      'نظام معالجة لغة طبيعية لتصنيف إيميلات العملاء حسب القصد والأهمية، وتوجيهها آلياً لفرق الدعم المختصة.',
    category: 'NLP',
    technologies: ['Transformers', 'BERT', 'Scikit-learn', 'FastAPI'],
    githubUrl: 'https://github.com/yaraalsiamy1',
    detailsUrl: '#',
    date: '2024',
    dateAr: '2024',
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'proj-4',
    title: 'Generative Image Modeling & Synthesis',
    titleAr: 'نماذج التوليد الصوري والذكاء الاصطناعي',
    description:
      'A deep generative model synthesizing novel images conditioned on class labels, exploring latent space representations.',
    descriptionAr:
      'نموذج توليدي عميق لإنشاء صور جديدة معتمدة على الفئات، مع فحص المساحة الكامنة وتبادلات جودة الصور.',
    category: 'Generative AI',
    technologies: ['GANs', 'DCGAN', 'PyTorch', 'NumPy'],
    githubUrl: 'https://github.com/yaraalsiamy1',
    detailsUrl: '#',
    date: '2024',
    dateAr: '2024',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'proj-5',
    title: 'Human Portrait Semantic Segmentation',
    titleAr: 'التجزئة الدلالية وفصل الأشخاص عن الخلفيات',
    description:
      'A semantic segmentation model isolating human figures from complex backgrounds for privacy-preserving video filters.',
    descriptionAr:
      'نموذج تجزئة دلالي يعزل الأشخاص عن الخلفيات المعقدة بدقة متناهية، لاستخدامات معالجة الصور وفلاتر الفيديو.',
    category: 'Computer Vision',
    technologies: ['U-Net', 'PyTorch', 'OpenCV', 'Albumentations'],
    githubUrl: 'https://github.com/yaraalsiamy1',
    detailsUrl: '#',
    date: '2023',
    dateAr: '2023',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
  },
];


export const recommendations = [
  {
    name: 'Dr. Hind Alsharif',
    nameAr: 'د. هند الشريف',
    position: 'Assistant Professor & Graduation Project Supervisor',
    positionAr: 'أستاذ مساعد ومشرفة مشروع التخرج',
    university: 'Umm Al-Qura University',
    universityAr: 'جامعة أم القرى',
    summary:
      'She successfully completed her graduation project under my supervision. In her graduation project, she proven to be a reliable person who is able to successfully develop plans and implement them. It is without hesitation that I give high recommendation to Yara.',
    summaryAr:
      'أكملت يارا مشروع تخرجها بنجاح تحت إشرافي. وفي مشروع تخرجها، أثبتت أنها شخصية موثوقة قادرة على تطوير الخطط وتنفيذها بنجاح. وبدون أي تردد أقدم أعلى توصية ليارا.',
    pdfUrl: `${BASE_PATH}/documents/Recommendation_Dr_Hind_Alsharif.pdf`,
    badge: 'Graduation Project Supervisor',
    badgeAr: 'مشرفة مشروع التخرج',
  },
  {
    name: 'Dr. Eiman Alharby',
    nameAr: 'د. إيمان الحربي',
    position: 'Assistant Professor, CS & AI Department',
    positionAr: 'أستاذ مساعد بقسم علوم الحاسب والذكاء الاصطناعي',
    university: 'Umm Al-Qura University',
    universityAr: 'جامعة أم القرى',
    summary:
      'During her academic studies, Yara consistently demonstrated dedication, responsibility, and a strong commitment to learning. She showed excellent analytical and problem-solving skills, actively participated in coursework and projects, and maintained a positive attitude toward academic challenges.',
    summaryAr:
      'خلال دراستها الأكاديمية، أظهرت يارا باستمرار التفاني والمسؤولية والالتزام القوي بالتعلم. وأبدت مهارات ممتازة في التحليل وحل المشكلات، وشهدت مشاركة فاعلة في المشاريع المقررات الدراسية.',
    pdfUrl: `${BASE_PATH}/documents/Recommendation_Dr_Eiman_Alharby.pdf`,
    badge: 'Academic Faculty',
    badgeAr: 'عضو الهيئة التدريسية',
  },
  {
    name: 'Dr. Dareen Fadolalkarim',
    nameAr: 'د. دارين فضل الكريم',
    position: 'Assistant Professor, CS & AI Department',
    positionAr: 'أستاذ مساعد بقسم علوم الحاسب والذكاء الاصطناعي',
    university: 'Umm Al-Qura University',
    universityAr: 'جامعة أم القرى',
    summary:
      'I taught Yara in the Introduction to Cybersecurity and Optimization and Constraint Programming courses. She demonstrated strong academic performance, earning an A+ grade in both courses, which reflects her hard work, dedication, and ability to meet high academic standards.',
    summaryAr:
      'درّست يارا في مقرري الأمن السيبراني وبرمجة التحسين. أظهرت أداءً أكاديمياً قوياً، وحصلت على درجة +A في كلا المقررين مما يعكس عملها الجاد وتفانيها وقدرتها على تحقيق أعلى المعايير.',
    pdfUrl: `${BASE_PATH}/documents/Recommendation_Dr_Dareen_Fadolalkarim.pdf`,
    badge: 'A+ Course Instructor',
    badgeAr: 'أستاذة المواد (+A)',
  },
  {
    name: 'Dr. Seereen Noorwali',
    nameAr: 'د. سيرين نورولي',
    position: 'Assistant Professor, CS & AI Department',
    positionAr: 'أستاذ مساعد بقسم علوم الحاسب والذكاء الاصطناعي',
    university: 'Umm Al-Qura University',
    universityAr: 'جامعة أم القرى',
    summary:
      'Throughout the semester in Computer Vision, she consistently demonstrated exceptional academic prowess, technical capability, and intellectual curiosity, ultimately earning one of the highest marks in the class. Beyond her outstanding performance, Yara distinguished herself as a natural leader and a highly collaborative team player.',
    summaryAr:
      'طوال الفصل الدراسي في مساق الرؤية الحاسوبية، أظهرت يارا تفوقاً أكاديمياً وقدرة تقنية استثنائية وشغفاً علمياً، وحصلت على إحدى أعلى الدرجات بالدفعة. وبالإضافة لأدائها، تميزت يارا كقائدة طبيعية وعضو فريق متعاون جداً.',

    pdfUrl: `${BASE_PATH}/documents/Recommendation_Dr_Seereen_Noorwali.pdf`,
    badge: 'Computer Vision Faculty',
    badgeAr: 'أستاذة الرؤية الحاسوبية',
  },
  {
    name: 'Dr. Hana Alghamdi',
    nameAr: 'د. هناء الغامدي',
    position: 'Assistant Professor, CS & AI Department',
    positionAr: 'أستاذ مساعد بقسم علوم الحاسب والذكاء الاصطناعي',
    university: 'Umm Al-Qura University',
    universityAr: 'جامعة أم القرى',
    summary:
      'Across several undergraduate courses including Natural Language Processing, Operating Systems Foundations, and Information Theory, she demonstrated strong academic ability, consistency, and a clear capacity to understand both theoretical and technical concepts. Yara was a committed and responsible student who approached challenging tasks in a structured manner.',
    summaryAr:
      'خلال عدة مقررات دراسية شملت معالجة اللغات الطبيعية، وأسس نظم التشغيل، ونظرية المعلومات، أظهرت يارا قدرة أكاديمية متميزة واستيعاباً عميقاً للمفاهيم النظرية والتقنية. وكانت طالبة ملتزمة ومسؤولة تتعامل مع المهام الصعبة بأسلوب منظم وفعال.',
    pdfUrl: `${BASE_PATH}/documents/Recommendation_Dr_Hana_Alghamdi.pdf`,
    badge: 'NLP & Systems Faculty',
    badgeAr: 'أستاذة معالجة اللغات ونظم التشغيل',
  },
];

export const contactItems = [
  { label: 'Email', labelAr: 'البريد الإلكتروني', value: profile.email, icon: Mail, href: `mailto:${profile.email}` },
  { label: 'Phone', labelAr: 'رقم التواصل', value: profile.phone, icon: Phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { label: 'LinkedIn', labelAr: 'لينكد إن', value: 'in/yara-alsiamy', icon: Linkedin, href: profile.linkedin },
  { label: 'GitHub', labelAr: 'جيت هاب', value: 'yaraalsiamy1', icon: Github, href: profile.github },
  { label: 'Location', labelAr: 'الموقع', value: profile.location, icon: MapPin, href: '#' },
];

export const socialIcons = {
  linkedin: Linkedin,
  github: Github,
  email: Mail,
};

export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'projects'
  | 'awards'
  | 'recommendations'
  | 'contact';

