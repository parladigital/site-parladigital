import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Monitor, BarChart3, Settings, Palette, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";
import iotImage from "@/assets/iot-frontend.jpg";

const FrontendsIot = () => {
  const { language } = useLanguage();

  const content = {
    pt: {
      hero: {
        title: "Frontends para Plataformas M2M & IoT",
        subtitle: "Interfaces sob medida para monitorar, analisar e gerenciar dispositivos M2M e IoT de forma clara e intuitiva."
      },
      whatWeOffer: {
        title: "O que oferecemos",
        description: "Desenvolvemos dashboards e interfaces de usuário para plataformas de Internet das Coisas (IoT) e Machine-to-Machine (M2M). Nossas soluções permitem que você visualize dados em tempo real, controle dispositivos remotamente e tome decisões baseadas em informações precisas.",
        description2: "Cada projeto é criado com foco em usabilidade, performance e escalabilidade, garantindo que sua plataforma cresça junto com seu negócio."
      },
      advantages: {
        title: "Vantagens das nossas soluções",
        items: [
          {
            icon: Monitor,
            title: "Layouts personalizáveis",
            description: "Dashboards adaptados às necessidades específicas do seu negócio e dos seus usuários"
          },
          {
            icon: BarChart3,
            title: "Gráficos e dados em tempo real",
            description: "Visualização clara de métricas, alertas e indicadores de performance dos seus dispositivos"
          },
          {
            icon: Settings,
            title: "UX focada em operação",
            description: "Interface intuitiva que facilita o monitoramento e controle, mesmo em ambientes complexos"
          },
          {
            icon: Palette,
            title: "White label e identidade visual",
            description: "Solução com a cara da sua marca, pronta para ser oferecida aos seus clientes"
          }
        ]
      },
      features: {
        title: "O que desenvolvemos",
        items: [
          "Dashboards de monitoramento em tempo real",
          "Painéis de controle para dispositivos IoT",
          "Interfaces de gerenciamento de frotas",
          "Sistemas de alerta e notificação",
          "Relatórios e análises de dados",
          "Aplicações web responsivas e mobile-first",
          "Integração com APIs e backends existentes",
          "Mapas interativos com geolocalização",
          "Customização completa de temas e branding"
        ]
      },
      cta: {
        title: "Transforme dados IoT em insights visuais",
        button: "Conversar com especialista"
      }
    },
    en: {
      hero: {
        title: "Frontends for M2M & IoT Platforms",
        subtitle: "Custom interfaces to monitor, analyze and manage M2M and IoT devices in a clear and intuitive way."
      },
      whatWeOffer: {
        title: "What we offer",
        description: "We develop dashboards and user interfaces for Internet of Things (IoT) and Machine-to-Machine (M2M) platforms. Our solutions allow you to visualize real-time data, remotely control devices, and make decisions based on accurate information.",
        description2: "Each project is created with a focus on usability, performance, and scalability, ensuring your platform grows with your business."
      },
      advantages: {
        title: "Advantages of our solutions",
        items: [
          {
            icon: Monitor,
            title: "Customizable layouts",
            description: "Dashboards tailored to your business and user specific needs"
          },
          {
            icon: BarChart3,
            title: "Real-time charts and data",
            description: "Clear visualization of metrics, alerts, and performance indicators of your devices"
          },
          {
            icon: Settings,
            title: "Operation-focused UX",
            description: "Intuitive interface that facilitates monitoring and control, even in complex environments"
          },
          {
            icon: Palette,
            title: "White label and visual identity",
            description: "Solution with your brand look, ready to be offered to your customers"
          }
        ]
      },
      features: {
        title: "What we develop",
        items: [
          "Real-time monitoring dashboards",
          "Control panels for IoT devices",
          "Fleet management interfaces",
          "Alert and notification systems",
          "Data reports and analytics",
          "Responsive and mobile-first web applications",
          "Integration with existing APIs and backends",
          "Interactive maps with geolocation",
          "Complete theme and branding customization"
        ]
      },
      cta: {
        title: "Transform IoT data into visual insights",
        button: "Talk to a specialist"
      }
    },
    es: {
      hero: {
        title: "Frontends para Plataformas M2M e IoT",
        subtitle: "Interfaces a medida para monitorear, analizar y gestionar dispositivos M2M e IoT de forma clara e intuitiva."
      },
      whatWeOffer: {
        title: "Lo que ofrecemos",
        description: "Desarrollamos dashboards e interfaces de usuario para plataformas de Internet de las Cosas (IoT) y Machine-to-Machine (M2M). Nuestras soluciones permiten visualizar datos en tiempo real, controlar dispositivos remotamente y tomar decisiones basadas en información precisa.",
        description2: "Cada proyecto es creado con enfoque en usabilidad, rendimiento y escalabilidad, garantizando que su plataforma crezca junto con su negocio."
      },
      advantages: {
        title: "Ventajas de nuestras soluciones",
        items: [
          {
            icon: Monitor,
            title: "Layouts personalizables",
            description: "Dashboards adaptados a las necesidades específicas de su negocio y sus usuarios"
          },
          {
            icon: BarChart3,
            title: "Gráficos y datos en tiempo real",
            description: "Visualización clara de métricas, alertas e indicadores de rendimiento de sus dispositivos"
          },
          {
            icon: Settings,
            title: "UX enfocada en operación",
            description: "Interfaz intuitiva que facilita el monitoreo y control, incluso en ambientes complejos"
          },
          {
            icon: Palette,
            title: "White label e identidad visual",
            description: "Solución con la imagen de su marca, lista para ser ofrecida a sus clientes"
          }
        ]
      },
      features: {
        title: "Lo que desarrollamos",
        items: [
          "Dashboards de monitoreo en tiempo real",
          "Paneles de control para dispositivos IoT",
          "Interfaces de gestión de flotas",
          "Sistemas de alerta y notificación",
          "Informes y análisis de datos",
          "Aplicaciones web responsivas y mobile-first",
          "Integración con APIs y backends existentes",
          "Mapas interactivos con geolocalización",
          "Customización completa de temas y branding"
        ]
      },
      cta: {
        title: "Transforme datos IoT en insights visuales",
        button: "Conversar con especialista"
      }
    }
  };

  const c = content[language] || content.pt;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12 sm:py-16 md:py-20 lg:py-32"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
                {c.hero.title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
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
                src={iotImage} 
                alt="IoT Frontends" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* What We Offer */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto space-y-6"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 md:mb-8">
              {c.whatWeOffer.title}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground text-center">
              {c.whatWeOffer.description}
            </p>
            <p className="text-base sm:text-lg text-muted-foreground text-center">
              {c.whatWeOffer.description2}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            {c.advantages.title}
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {c.advantages.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  className="bg-card p-6 md:p-8 rounded-lg shadow-lg border border-border hover:shadow-xl transition-shadow"
                >
                  <Icon className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4" />
                  <h3 className="text-lg sm:text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">
              {c.features.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {c.features.items.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground">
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

export default FrontendsIot;
