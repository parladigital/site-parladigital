import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, Zap, MessageCircle, Phone, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";
import chatbotImage from "@/assets/chatbot-service.jpg";

const UraChatbot = () => {
  const { t } = useLanguage();

  const content = {
    pt: {
      hero: {
        title: "URA Telefônica & Whatsapp Chatbot – Atendimento ágil e organizado",
        subtitle: "Melhore a experiência do seu cliente com atendimento estruturado, 24 horas por dia, por voz e WhatsApp."
      },
      whatWeOffer: {
        title: "O que oferecemos",
        description: "Transformamos o atendimento da sua empresa com soluções inteligentes e automatizadas que funcionam 24/7, garantindo que nenhum cliente fique sem resposta."
      },
      advantages: {
        title: "Vantagens",
        items: [
          { icon: Clock, text: "Atendimento 24 horas por dia, 7 dias por semana" },
          { icon: Zap, text: "Respostas instantâneas às perguntas mais frequentes" },
          { icon: MessageCircle, text: "Menus personalizados de acordo com seu negócio" },
          { icon: Phone, text: "Encaminhamento inteligente para atendimento humano" },
          { icon: CheckCircle, text: "Redução de custos operacionais" }
        ]
      },
      ura: {
        title: "URA Telefônica",
        description: "Organize o atendimento telefônico da sua empresa com menus de voz interativos que direcionam o cliente ao setor correto, coletam informações e fornecem respostas automáticas.",
        features: [
          "Menu de opções personalizado",
          "Gravação profissional de locuções",
          "Integração com ramais e departamentos",
          "Coleta de dados do cliente",
          "Horários de atendimento flexíveis"
        ]
      },
      chatbot: {
        title: "Whatsapp Chatbot",
        description: "Automatize conversas no WhatsApp com chatbots inteligentes que atendem, respondem perguntas, enviam informações e encaminham para vendas ou suporte quando necessário.",
        features: [
          "Respostas automáticas programadas",
          "Fluxos conversacionais personalizados",
          "Envio de catálogos e informações de produtos",
          "Agendamento automático",
          "Integração com CRM e sistemas internos",
          "Relatórios de conversas e performance"
        ]
      },
      cta: {
        title: "Melhore seu atendimento hoje mesmo",
        button: "Solicitar demonstração"
      }
    },
    en: {
      hero: {
        title: "IVR & WhatsApp Chatbot – Agile and organized service",
        subtitle: "Improve your customer experience with structured service, 24 hours a day, by voice and WhatsApp."
      },
      whatWeOffer: {
        title: "What we offer",
        description: "We transform your company's service with intelligent and automated solutions that work 24/7, ensuring no customer goes unanswered."
      },
      advantages: {
        title: "Advantages",
        items: [
          { icon: Clock, text: "24/7 service availability" },
          { icon: Zap, text: "Instant answers to frequently asked questions" },
          { icon: MessageCircle, text: "Customized menus according to your business" },
          { icon: Phone, text: "Intelligent routing to human assistance" },
          { icon: CheckCircle, text: "Operational cost reduction" }
        ]
      },
      ura: {
        title: "IVR (Interactive Voice Response)",
        description: "Organize your company's phone service with interactive voice menus that direct customers to the correct department, collect information, and provide automated responses.",
        features: [
          "Customized options menu",
          "Professional voice recording",
          "Integration with extensions and departments",
          "Customer data collection",
          "Flexible service hours"
        ]
      },
      chatbot: {
        title: "WhatsApp Chatbot",
        description: "Automate WhatsApp conversations with intelligent chatbots that serve, answer questions, send information, and route to sales or support when needed.",
        features: [
          "Programmed automatic responses",
          "Personalized conversation flows",
          "Catalog and product information delivery",
          "Automatic scheduling",
          "CRM and internal systems integration",
          "Conversation and performance reports"
        ]
      },
      cta: {
        title: "Improve your service today",
        button: "Request demo"
      }
    },
    es: {
      hero: {
        title: "IVR & Chatbot de WhatsApp – Atención ágil y organizada",
        subtitle: "Mejore la experiencia de su cliente con atención estructurada, 24 horas al día, por voz y WhatsApp."
      },
      whatWeOffer: {
        title: "Lo que ofrecemos",
        description: "Transformamos la atención de su empresa con soluciones inteligentes y automatizadas que funcionan 24/7, garantizando que ningún cliente quede sin respuesta."
      },
      advantages: {
        title: "Ventajas",
        items: [
          { icon: Clock, text: "Atención 24 horas al día, 7 días a la semana" },
          { icon: Zap, text: "Respuestas instantáneas a preguntas frecuentes" },
          { icon: MessageCircle, text: "Menús personalizados según su negocio" },
          { icon: Phone, text: "Direccionamiento inteligente a atención humana" },
          { icon: CheckCircle, text: "Reducción de costos operacionales" }
        ]
      },
      ura: {
        title: "IVR Telefónico",
        description: "Organice la atención telefónica de su empresa con menús de voz interactivos que direccionan al cliente al sector correcto, recolectan información y proporcionan respuestas automáticas.",
        features: [
          "Menú de opciones personalizado",
          "Grabación profesional de locuciones",
          "Integración con extensiones y departamentos",
          "Recolección de datos del cliente",
          "Horarios de atención flexibles"
        ]
      },
      chatbot: {
        title: "Chatbot de WhatsApp",
        description: "Automatice conversaciones en WhatsApp con chatbots inteligentes que atienden, responden preguntas, envían información y direccionan a ventas o soporte cuando sea necesario.",
        features: [
          "Respuestas automáticas programadas",
          "Flujos conversacionales personalizados",
          "Envío de catálogos e información de productos",
          "Agendamiento automático",
          "Integración con CRM y sistemas internos",
          "Informes de conversaciones y rendimiento"
        ]
      },
      cta: {
        title: "Mejore su atención hoy mismo",
        button: "Solicitar demostración"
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
                src={chatbotImage} 
                alt="URA & Chatbot" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* What We Offer */}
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
              {c.whatWeOffer.title}
            </h2>
            <p className="text-lg text-muted-foreground">
              {c.whatWeOffer.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {c.advantages.items.map((item, index) => {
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

      {/* URA Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {c.ura.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {c.ura.description}
            </p>
            <ul className="space-y-3">
              {c.ura.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Chatbot Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {c.chatbot.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {c.chatbot.description}
            </p>
            <ul className="space-y-3">
              {c.chatbot.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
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

export default UraChatbot;
