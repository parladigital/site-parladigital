import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  pt: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'Sobre',
    'nav.services': 'Serviços',
    'nav.blog': 'Blog',
    'nav.contact': 'Contato',
    
    // Services
    'services.inbound': 'Inbound Marketing',
    'services.outbound': 'Outbound Marketing',
    'services.paidtraffic': 'Tráfego Pago',
    'services.ura': 'URA & Whatsapp Chatbot',
    'services.sites': 'Sites & SEO',
    'services.frontends': 'Frontends M2M & IoT',
    'services.design': 'Design Criativo',
    
    // Hero
    'hero.title': 'Marketing digital simples, direto e focado em resultado',
    'hero.subtitle': 'Estratégia, criatividade e dados para impulsionar suas vendas e a presença da sua marca na internet.',
    'hero.cta.primary': 'Converse com a Parla Digital',
    'hero.cta.secondary': 'Ver soluções',
    
    // Common
    'common.learn_more': 'Saiba mais',
    'common.contact': 'Entrar em contato',
    'common.request_quote': 'Solicitar orçamento',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Services
    'services.inbound': 'Inbound Marketing',
    'services.outbound': 'Outbound Marketing',
    'services.paidtraffic': 'Paid Traffic',
    'services.ura': 'IVR & Whatsapp Chatbot',
    'services.sites': 'Websites & SEO',
    'services.frontends': 'M2M & IoT Frontends',
    'services.design': 'Creative Design',
    
    // Hero
    'hero.title': 'Simple, direct digital marketing focused on results',
    'hero.subtitle': 'Strategy, creativity, and data to boost your sales and your brand\'s online presence.',
    'hero.cta.primary': 'Talk to Parla Digital',
    'hero.cta.secondary': 'View solutions',
    
    // Common
    'common.learn_more': 'Learn more',
    'common.contact': 'Get in touch',
    'common.request_quote': 'Request quote',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Sobre',
    'nav.services': 'Servicios',
    'nav.blog': 'Blog',
    'nav.contact': 'Contacto',
    
    // Services
    'services.inbound': 'Inbound Marketing',
    'services.outbound': 'Outbound Marketing',
    'services.paidtraffic': 'Tráfico Pago',
    'services.ura': 'IVR & Chatbot de Whatsapp',
    'services.sites': 'Sitios Web & SEO',
    'services.frontends': 'Frontends M2M & IoT',
    'services.design': 'Diseño Creativo',
    
    // Hero
    'hero.title': 'Marketing digital simple, directo y enfocado en resultados',
    'hero.subtitle': 'Estrategia, creatividad y datos para impulsar sus ventas y la presencia de su marca en internet.',
    'hero.cta.primary': 'Hablar con Parla Digital',
    'hero.cta.secondary': 'Ver soluciones',
    
    // Common
    'common.learn_more': 'Saber más',
    'common.contact': 'Contactar',
    'common.request_quote': 'Solicitar presupuesto',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
