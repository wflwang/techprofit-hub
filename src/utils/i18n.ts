export interface Translation {
  [key: string]: string;
}

export interface LanguageConfig {
  code: string;
  name: string;
  flag: string;
  direction: 'ltr' | 'rtl';
  translations: Translation;
}

export const languages: LanguageConfig[] = [
  {
    code: 'en',
    name: 'English',
    flag: '🇺🇸',
    direction: 'ltr',
    translations: {
      'nav.home': 'Home',
      'nav.articles': 'Articles',
      'nav.courses': 'Courses',
      'nav.pricing': 'Pricing',
      'nav.dashboard': 'Dashboard',
      'nav.about': 'About',
      'hero.title': 'Monetize Your Technical Expertise',
      'hero.subtitle': 'Join thousands of developers earning passive income through our platform. Create premium content, sell courses, and leverage multiple revenue streams to build your tech empire.',
      'hero.cta.start': 'Start Earning Today',
      'hero.cta.demo': 'Watch Demo',
      'features.title': 'Everything You Need to Earn More',
      'features.subtitle': 'A complete platform designed specifically for tech professionals to monetize their skills effectively.',
      'feature.streams': 'Multiple Revenue Streams',
      'feature.streams.desc': 'Combine subscriptions, ads, courses, and affiliate marketing for maximum earnings',
      'feature.analytics': 'Real-time Analytics',
      'feature.analytics.desc': 'Track performance, optimize strategies, and maximize your revenue potential',
      'feature.global': 'Global Audience',
      'feature.global.desc': 'Reach developers worldwide with multi-language support and localized content',
      'feature.security': 'Secure Payments',
      'feature.security.desc': 'Enterprise-grade security with PCI compliance and fraud protection',
      'feature.scaling': 'Automated Scaling',
      'feature.scaling.desc': 'Grow your revenue without increasing workload through smart automation',
      'feature.community': 'Community Network',
      'feature.community.desc': 'Connect with other creators, share insights, and collaborate on projects',
      'dashboard.title': 'Complete Monetization Dashboard',
      'dashboard.subtitle': 'Manage all your revenue streams from one centralized dashboard with real-time analytics and optimization tools.',
      'faq.title': 'Frequently Asked Questions',
      'faq.subtitle': 'Get answers to common questions about monetizing your technical skills',
      'faq.earnings': 'How much can I earn on TechProfitHub?',
      'faq.earnings.answer': 'Earnings vary based on content quality and engagement. Our top creators earn $5,000-$15,000 monthly through multiple revenue streams.',
      'faq.content': 'What types of content perform best?',
      'faq.content.answer': 'In-depth tutorials, coding courses, framework comparisons, and real-world project guides generate the highest revenue.',
      'faq.payout': 'Is there a minimum payout threshold?',
      'faq.payout.answer': 'Yes, the minimum payout is $50. Payments are processed monthly via PayPal, bank transfer, or cryptocurrency.',
      'faq.getting_started': 'How do I get started as a creator?',
      'faq.getting_started.answer': 'Sign up for free, complete your profile, and start publishing content. Our team will help you optimize for maximum earnings.',
      'faq.support': 'What support do you provide?',
      'faq.support.answer': 'We offer 24/7 support, content strategy guidance, technical assistance, and regular performance reviews.',
      'faq.protection': 'Is my content protected?',
      'faq.protection.answer': 'Yes, we use industry-standard DRM protection, content licensing, and strict copyright enforcement.',
      'footer.newsletter': 'Stay Updated',
      'footer.newsletter.placeholder': 'Your email address',
      'footer.newsletter.subscribe': 'Subscribe',
      'footer.newsletter.note': 'Weekly insights on tech monetization',
      'footer.follow': 'Follow Us',
      'footer.copyright': 'TechProfitHub. All rights reserved.',
      'footer.trust': 'Trusted by',
    },
  },
  {
    code: 'es',
    name: 'Spanish',
    flag: '🇪🇸',
    direction: 'ltr',
    translations: {
      'nav.home': 'Inicio',
      'nav.articles': 'Artículos',
      'nav.courses': 'Cursos',
      'nav.pricing': 'Precios',
      'nav.dashboard': 'Panel',
      'nav.about': 'Acerca de',
      'hero.title': 'Monetiza tu Experiencia Técnica',
      'hero.subtitle': 'Únete a miles de desarrolladores que generan ingresos pasivos a través de nuestra plataforma. Crea contenido premium, vende cursos y aprovecha múltiples fuentes de ingresos para construir tu imperio tecnológico.',
      'hero.cta.start': 'Comienza a Ganar Hoy',
      'hero.cta.demo': 'Ver Demo',
      'features.title': 'Todo lo que Necesitas para Ganar Más',
      'features.subtitle': 'Una plataforma completa diseñada específicamente para profesionales técnicos que desean monetizar sus habilidades de manera efectiva.',
      'feature.streams': 'Múltiples Fuentes de Ingresos',
      'feature.streams.desc': 'Combina suscripciones, anuncios, cursos y marketing de afiliados para maximizar tus ganancias',
      'feature.analytics': 'Analíticas en Tiempo Real',
      'feature.analytics.desc': 'Seguimiento de rendimiento, optimización de estrategias y maximización de tu potencial de ingresos',
      'feature.global': 'Audiencia Global',
      'feature.global.desc': 'Llega a desarrolladores en todo el mundo con soporte multilingüe y contenido localizado',
      'feature.security': 'Pagos Seguros',
      'feature.security.desc': 'Seguridad de nivel empresarial con cumplimiento PCI y protección contra fraudes',
      'feature.scaling': 'Escalado Automatizado',
      'feature.scaling.desc': 'Aumenta tus ingresos sin incrementar la carga de trabajo mediante automatización inteligente',
      'feature.community': 'Red Comunitaria',
      'feature.community.desc': 'Conéctate con otros creadores, comparte conocimientos y colabora en proyectos',
    },
  },
  {
    code: 'fr',
    name: 'French',
    flag: '🇫🇷',
    direction: 'ltr',
    translations: {
      'nav.home': 'Accueil',
      'nav.articles': 'Articles',
      'nav.courses': 'Cours',
      'nav.pricing': 'Tarifs',
      'nav.dashboard': 'Tableau de bord',
      'nav.about': 'À propos',
      'hero.title': 'Monétisez votre Expertise Technique',
      'hero.subtitle': 'Rejoignez des milliers de développeurs générant des revenus passifs grâce à notre plateforme. Créez du contenu premium, vendez des cours et exploitez plusieurs flux de revenus pour construire votre empire technologique.',
      'hero.cta.start': 'Commencez à Gagner Aujourd\'hui',
      'hero.cta.demo': 'Voir la Démo',
      'features.title': 'Tout ce dont vous avez besoin pour Gagner Plus',
      'features.subtitle': 'Une plateforme complète conçue spécifiquement pour les professionnels de la technologie souhaitant monétiser efficacement leurs compétences.',
    },
  },
  {
    code: 'de',
    name: 'German',
    flag: '🇩🇪',
    direction: 'ltr',
    translations: {
      'nav.home': 'Startseite',
      'nav.articles': 'Artikel',
      'nav.courses': 'Kurse',
      'nav.pricing': 'Preise',
      'nav.dashboard': 'Dashboard',
      'nav.about': 'Über uns',
      'hero.title': 'Monetarisieren Sie Ihr Technisches Fachwissen',
      'hero.subtitle': 'Schließen Sie sich Tausenden von Entwicklern an, die passives Einkommen durch unsere Plattform generieren. Erstellen Sie Premium-Inhalte, verkaufen Sie Kurse und nutzen Sie mehrere Einnahmequellen, um Ihr Technologie-Imperium aufzubauen.',
      'hero.cta.start': 'Heute mit dem Verdienen beginnen',
      'hero.cta.demo': 'Demo ansehen',
    },
  },
];

class I18nService {
  private currentLanguage: string = 'en';
  private translations: Map<string, Translation> = new Map();

  constructor() {
    languages.forEach(lang => {
      this.translations.set(lang.code, lang.translations);
    });
  }

  setLanguage(languageCode: string) {
    if (this.translations.has(languageCode)) {
      this.currentLanguage = languageCode;
      document.documentElement.lang = languageCode;
      document.documentElement.dir = this.getCurrentDirection();
      localStorage.setItem('preferred_language', languageCode);
    }
  }

  getCurrentLanguage() {
    return this.currentLanguage;
  }

  getCurrentDirection(): 'ltr' | 'rtl' {
    const lang = languages.find(l => l.code === this.currentLanguage);
    return lang?.direction || 'ltr';
  }

  t(key: string, params?: Record<string, string>): string {
    const translation = this.translations.get(this.currentLanguage)?.[key] || 
                       this.translations.get('en')?.[key] || 
                       key;

    if (params) {
      return Object.entries(params).reduce((text, [param, value]) => {
        return text.replace(`{{${param}}}`, value);
      }, translation);
    }

    return translation;
  }

  formatCurrency(amount: number, currency: string = 'USD'): string {
    const formatter = new Intl.NumberFormat(this.currentLanguage, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    });
    return formatter.format(amount);
  }

  formatDate(date: Date, style: 'short' | 'medium' | 'long' = 'medium'): string {
    const formatter = new Intl.DateTimeFormat(this.currentLanguage, {
      dateStyle: style,
    });
    return formatter.format(date);
  }

  formatNumber(number: number): string {
    const formatter = new Intl.NumberFormat(this.currentLanguage);
    return formatter.format(number);
  }

  initialize() {
    const savedLanguage = localStorage.getItem('preferred_language');
    const browserLanguage = navigator.language.split('-')[0];
    
    if (savedLanguage && this.translations.has(savedLanguage)) {
      this.setLanguage(savedLanguage);
    } else if (this.translations.has(browserLanguage)) {
      this.setLanguage(browserLanguage);
    } else {
      this.setLanguage('en');
    }
  }

  getAvailableLanguages() {
    return languages.map(({ code, name, flag }) => ({ code, name, flag }));
  }
}

export const i18n = new I18nService();

// React Hook for translations
export const useTranslation = () => {
  return {
    t: i18n.t.bind(i18n),
    currentLanguage: i18n.getCurrentLanguage(),
    setLanguage: i18n.setLanguage.bind(i18n),
    availableLanguages: i18n.getAvailableLanguages(),
    formatCurrency: i18n.formatCurrency.bind(i18n),
    formatDate: i18n.formatDate.bind(i18n),
    formatNumber: i18n.formatNumber.bind(i18n),
  };
};