import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Code, Search, Smartphone, Zap, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";
import websitesImage from "@/assets/websites-seo.jpg";

const SitesSeo = () => {
  const { t } = useLanguage();

  const content = {
    pt: {
      hero: {
        title: "Sites profissionais & SEO – Sua empresa bem posicionada na internet",
        subtitle: "Desenvolvemos sites que comunicam com clareza, passam credibilidade e são pensados para serem encontrados e converterem visitantes em oportunidades."
      },
      whatWeDo: {
        title: "O que fazemos",
        description: "Criamos sites modernos, responsivos e otimizados para motores de busca. Cada projeto é desenvolvido pensando na experiência do usuário e nos objetivos de negócio da sua empresa."
      },
      features: {
        title: "Principais recursos",
        items: [
          { icon: Smartphone, text: "Sites responsivos que funcionam perfeitamente em qualquer dispositivo" },
          { icon: Search, text: "Estrutura SEO para melhor posicionamento no Google" },
          { icon: Code, text: "Código limpo e performance otimizada" },
          { icon: Zap, text: "Integração com CRM, e-mail marketing e outras ferramentas" }
        ]
      },
      services: {
        title: "Nossos serviços incluem",
        items: [
          {
            title: "Desenvolvimento Web Profissional",
            items: [
              "Sites institucionais",
              "Landing pages de alta conversão",
              "Portfólios e catálogos online",
              "Blogs integrados",
              "E-commerce (lojas virtuais)"
            ]
          },
          {
            title: "SEO - Otimização para Motores de Busca",
            items: [
              "Análise de palavras-chave",
              "Otimização on-page (títulos, meta tags, URLs)",
              "Otimização de velocidade",
              "Link building e autoridade de domínio",
              "Relatórios mensais de posicionamento",
              "Conteúdo otimizado para SEO"
            ]
          },
          {
            title: "Manutenção e Suporte Contínuo",
            items: [
              "Atualizações de segurança",
              "Backup automático",
              "Suporte técnico",
              "Ajustes e melhorias",
              "Monitoramento de performance"
            ]
          }
        ]
      },
      cta: {
        title: "Coloque sua empresa online com um site profissional",
        button: "Solicitar orçamento"
      }
    },
    en: {
      hero: {
        title: "Professional websites & SEO – Your company well positioned online",
        subtitle: "We develop websites that communicate clearly, convey credibility, and are designed to be found and convert visitors into opportunities."
      },
      whatWeDo: {
        title: "What we do",
        description: "We create modern, responsive, and search engine optimized websites. Each project is developed thinking about user experience and your company's business objectives."
      },
      features: {
        title: "Main features",
        items: [
          { icon: Smartphone, text: "Responsive websites that work perfectly on any device" },
          { icon: Search, text: "SEO structure for better Google positioning" },
          { icon: Code, text: "Clean code and optimized performance" },
          { icon: Zap, text: "Integration with CRM, email marketing and other tools" }
        ]
      },
      services: {
        title: "Our services include",
        items: [
          {
            title: "Professional Web Development",
            items: [
              "Institutional websites",
              "High conversion landing pages",
              "Portfolios and online catalogs",
              "Integrated blogs",
              "E-commerce (online stores)"
            ]
          },
          {
            title: "SEO - Search Engine Optimization",
            items: [
              "Keyword analysis",
              "On-page optimization (titles, meta tags, URLs)",
              "Speed optimization",
              "Link building and domain authority",
              "Monthly positioning reports",
              "SEO-optimized content"
            ]
          },
          {
            title: "Maintenance and Ongoing Support",
            items: [
              "Security updates",
              "Automatic backup",
              "Technical support",
              "Adjustments and improvements",
              "Performance monitoring"
            ]
          }
        ]
      },
      cta: {
        title: "Put your company online with a professional website",
        button: "Request quote"
      }
    },
    es: {
      hero: {
        title: "Sitios web profesionales & SEO – Su empresa bien posicionada en internet",
        subtitle: "Desarrollamos sitios web que comunican con claridad, transmiten credibilidad y están pensados para ser encontrados y convertir visitantes en oportunidades."
      },
      whatWeDo: {
        title: "Lo que hacemos",
        description: "Creamos sitios web modernos, responsivos y optimizados para motores de búsqueda. Cada proyecto es desarrollado pensando en la experiencia del usuario y en los objetivos de negocio de su empresa."
      },
      features: {
        title: "Principales características",
        items: [
          { icon: Smartphone, text: "Sitios responsivos que funcionan perfectamente en cualquier dispositivo" },
          { icon: Search, text: "Estructura SEO para mejor posicionamiento en Google" },
          { icon: Code, text: "Código limpio y rendimiento optimizado" },
          { icon: Zap, text: "Integración con CRM, email marketing y otras herramientas" }
        ]
      },
      services: {
        title: "Nuestros servicios incluyen",
        items: [
          {
            title: "Desarrollo Web Profesional",
            items: [
              "Sitios institucionales",
              "Landing pages de alta conversión",
              "Portafolios y catálogos online",
              "Blogs integrados",
              "E-commerce (tiendas virtuales)"
            ]
          },
          {
            title: "SEO - Optimización para Motores de Búsqueda",
            items: [
              "Análisis de palabras clave",
              "Optimización on-page (títulos, meta tags, URLs)",
              "Optimización de velocidad",
              "Link building y autoridad de dominio",
              "Informes mensuales de posicionamiento",
              "Contenido optimizado para SEO"
            ]
          },
          {
            title: "Mantenimiento y Soporte Continuo",
            items: [
              "Actualizaciones de seguridad",
              "Backup automático",
              "Soporte técnico",
              "Ajustes y mejoras",
              "Monitoreo de rendimiento"
            ]
          }
        ]
      },
      cta: {
        title: "Ponga su empresa en línea con un sitio web profesional",
        button: "Solicitar presupuesto"
      }
    }
  };

  const lang = t('lang') as 'pt' | 'en' | 'es';
  const c = content[lang];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                {c.hero.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                {c.hero.subtitle}
              </p>
              <Link to="/contato">
                <Button size="lg" className="text-lg px-8">
                  {c.cta.button}
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img 
                src={websitesImage} 
                alt="Sites & SEO" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* What We Do */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              {c.whatWeDo.title}
            </h2>
            <p className="text-lg text-muted-foreground">
              {c.whatWeDo.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            {c.features.title}
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {c.features.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  className="flex items-start gap-4 bg-card p-6 rounded-lg shadow border border-border"
                >
                  <Icon className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <p className="text-foreground">{item.text}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            {c.services.title}
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {c.services.items.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="bg-card p-8 rounded-lg shadow-lg border border-border"
              >
                <h3 className="text-xl font-bold mb-6">{service.title}</h3>
                <ul className="space-y-3">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              {c.cta.title}
            </h2>
            <Link to="/contato">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                {c.cta.button}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SitesSeo;
