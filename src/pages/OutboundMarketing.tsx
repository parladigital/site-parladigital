import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Mail, Users } from "lucide-react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";
import outboundImage from "@/assets/outbound-marketing.jpg";

const OutboundMarketing = () => {
  const { language } = useLanguage();

  const content = {
    pt: {
      hero: {
        title: "Outbound Marketing – Chegue até os clientes certos",
        subtitle: "Estruturamos ações ativas de prospecção e campanhas direcionadas para acelerar a geração de oportunidades."
      },
      whatIs: {
        title: "O que é Outbound Marketing",
        description: "O Outbound Marketing é a estratégia de marketing ativa, onde sua empresa vai até o cliente. Através de técnicas como cold calling, e-mail marketing direcionado e prospecção qualificada, alcançamos diretamente quem tem maior potencial de se tornar cliente.",
        description2: "Na Parla Digital, estruturamos campanhas de outbound com foco em geração de leads qualificados, automação de processos e integração com seu CRM para garantir máxima eficiência em cada contato."
      },
      howWeWork: {
        title: "Como atuamos",
        items: [
          {
            icon: Target,
            title: "Geração e Qualificação de Leads",
            description: "Identificamos e mapeamos seu público-alvo ideal, criando listas qualificadas de prospecção com base em critérios como segmento, porte da empresa, cargo dos decisores e potencial de negócio."
          },
          {
            icon: Mail,
            title: "Campanhas de E-mail Marketing Direcionado",
            description: "Desenvolvemos sequências automatizadas de e-mails personalizados, com copy persuasivo e segmentação avançada, para nutrir leads e gerar oportunidades de venda qualificadas."
          },
          {
            icon: Users,
            title: "Integração com outras ações de marketing",
            description: "Combinamos outbound com inbound, remarketing e mídias pagas para criar uma estratégia completa que maximiza o ROI e reduz o ciclo de vendas."
          }
        ]
      },
      cta: {
        title: "Acelere suas vendas com Outbound Marketing profissional",
        button: "Falar com especialista"
      }
    },
    en: {
      hero: {
        title: "Outbound Marketing – Reach the right customers",
        subtitle: "We structure active prospecting actions and targeted campaigns to accelerate opportunity generation."
      },
      whatIs: {
        title: "What is Outbound Marketing",
        description: "Outbound Marketing is the active marketing strategy where your company goes to the customer. Through techniques like cold calling, targeted email marketing, and qualified prospecting, we directly reach those with the highest potential to become customers.",
        description2: "At Parla Digital, we structure outbound campaigns focused on generating qualified leads, process automation, and CRM integration to ensure maximum efficiency in every contact."
      },
      howWeWork: {
        title: "How we work",
        items: [
          {
            icon: Target,
            title: "Lead Generation and Qualification",
            description: "We identify and map your ideal target audience, creating qualified prospecting lists based on criteria such as segment, company size, decision-maker positions, and business potential."
          },
          {
            icon: Mail,
            title: "Targeted Email Marketing Campaigns",
            description: "We develop automated sequences of personalized emails with persuasive copy and advanced segmentation to nurture leads and generate qualified sales opportunities."
          },
          {
            icon: Users,
            title: "Integration with other marketing actions",
            description: "We combine outbound with inbound, remarketing, and paid media to create a complete strategy that maximizes ROI and reduces the sales cycle."
          }
        ]
      },
      cta: {
        title: "Accelerate your sales with professional Outbound Marketing",
        button: "Talk to a specialist"
      }
    },
    es: {
      hero: {
        title: "Outbound Marketing – Llegue a los clientes correctos",
        subtitle: "Estructuramos acciones activas de prospección y campañas dirigidas para acelerar la generación de oportunidades."
      },
      whatIs: {
        title: "Qué es Outbound Marketing",
        description: "El Outbound Marketing es la estrategia de marketing activo, donde su empresa va al cliente. A través de técnicas como llamadas en frío, email marketing dirigido y prospección calificada, alcanzamos directamente a quien tiene mayor potencial de convertirse en cliente.",
        description2: "En Parla Digital, estructuramos campañas de outbound con enfoque en generación de leads calificados, automatización de procesos e integración con su CRM para garantizar máxima eficiencia en cada contacto."
      },
      howWeWork: {
        title: "Cómo actuamos",
        items: [
          {
            icon: Target,
            title: "Generación y Calificación de Leads",
            description: "Identificamos y mapeamos su público objetivo ideal, creando listas calificadas de prospección basadas en criterios como segmento, tamaño de empresa, cargo de decisores y potencial de negocio."
          },
          {
            icon: Mail,
            title: "Campañas de Email Marketing Dirigido",
            description: "Desarrollamos secuencias automatizadas de emails personalizados con copy persuasivo y segmentación avanzada para nutrir leads y generar oportunidades de venta calificadas."
          },
          {
            icon: Users,
            title: "Integración con otras acciones de marketing",
            description: "Combinamos outbound con inbound, remarketing y medios pagos para crear una estrategia completa que maximiza el ROI y reduce el ciclo de ventas."
          }
        ]
      },
      cta: {
        title: "Acelere sus ventas con Outbound Marketing profesional",
        button: "Hablar con especialista"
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
                src={outboundImage} 
                alt="Outbound Marketing" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* What is Outbound Marketing */}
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
              {c.whatIs.title}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground text-center">
              {c.whatIs.description}
            </p>
            <p className="text-base sm:text-lg text-muted-foreground text-center">
              {c.whatIs.description2}
            </p>
          </motion.div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12"
          >
            {c.howWeWork.title}
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
          >
            {c.howWeWork.items.map((item, index) => {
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

export default OutboundMarketing;
