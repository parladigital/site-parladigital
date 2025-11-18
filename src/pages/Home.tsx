import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, Target, Users, Zap, TrendingUp, MessageSquare, Code, Palette, DollarSign } from 'lucide-react';
import heroImage from '@/assets/hero-marketing-team.jpg';
import inboundImage from '@/assets/inbound-marketing.jpg';
import outboundImage from '@/assets/outbound-marketing.jpg';
import paidAdsImage from '@/assets/paid-ads-dashboard.jpg';
import chatbotImage from '@/assets/chatbot-service.jpg';
import sitesImage from '@/assets/websites-seo.jpg';
import iotImage from '@/assets/iot-frontend.jpg';
import designImage from '@/assets/creative-design.jpg';

export default function Home() {
  const { t, language } = useLanguage();

  const content = {
    pt: {
      whatWeDo: 'O que a Parla Digital faz pela sua marca',
      whatWeDoDesc: 'Somos uma agência de marketing digital que une estratégia, conteúdo e performance para gerar resultado real: mais visibilidade, mais relacionamento e mais vendas.',
      whyChoose: 'Por que escolher a Parla Digital?',
      testimonialText: 'A Parla Digital nos ajudou a organizar nossa presença online, melhorar o SEO e profissionalizar nossas campanhas. Hoje temos mais leads qualificados e um site que realmente reflete nosso escritório.',
      testimonialAuthor: 'Luana Basilio',
      testimonialRole: 'Advogada-sócia da Rea & Basilio Advogadas',
      ctaTitle: 'Precisando alavancar os seus negócios?',
      ctaSubtitle: 'Potencialize seus resultados com uma estratégia de marketing digital feita sob medida para a sua empresa.',
      ctaButton: 'Converse Conosco',
      ctaText: 'Basta entrar em contato com nossa equipe, compartilhar suas metas de negócios e vamos desenhar juntos um plano de ação claro e executável.',
      services: [
        {
          title: 'Inbound Marketing',
          description: 'Atraímos, engajamos e nutrimos seu público-alvo com conteúdo relevante, SEO e presença consistente nas redes sociais.',
          icon: Target,
          link: '/servicos/inbound-marketing',
          image: inboundImage,
        },
        {
          title: 'Outbound Marketing',
          description: 'Criamos abordagens ativas, campanhas segmentadas e prospecção estruturada para chegar até os clientes certos.',
          icon: TrendingUp,
          link: '/servicos/outbound-marketing',
          image: outboundImage,
        },
        {
          title: 'Tráfego Pago',
          description: 'Campanhas de anúncios estratégicas no Google, Meta e LinkedIn para gerar leads qualificados e aumentar suas vendas.',
          icon: DollarSign,
          link: '/servicos/trafego-pago',
          image: paidAdsImage,
        },
        {
          title: 'URA & Whatsapp Chatbot',
          description: 'Automatize e organize o atendimento da sua empresa, com respostas rápidas, roteamento inteligente e disponibilidade 24/7.',
          icon: MessageSquare,
          link: '/servicos/ura-chatbot',
          image: chatbotImage,
        },
        {
          title: 'Sites & SEO',
          description: 'Desenvolvemos sites profissionais e otimizações de SEO para sua empresa ser encontrada e gerar oportunidades.',
          icon: Zap,
          link: '/servicos/sites-seo',
          image: sitesImage,
        },
        {
          title: 'Frontends M2M & IoT',
          description: 'Interfaces personalizadas para plataformas M2M e IoT, com gráficos e dashboards sob medida para seus dispositivos.',
          icon: Code,
          link: '/servicos/frontends-iot',
          image: iotImage,
        },
        {
          title: 'Design Criativo',
          description: 'Identidade visual, peças gráficas e materiais digitais para reforçar sua marca em todos os pontos de contato.',
          icon: Palette,
          link: '/servicos/design-criativo',
          image: designImage,
        },
      ],
      reasons: [
        'Estratégia personalizada para o seu modelo de negócio',
        'Equipe focada em resultado e relacionamento de longo prazo',
        'Atendimento próximo, transparente e consultivo',
        'Soluções integradas: conteúdo, mídia, tecnologia e design',
      ],
    },
    en: {
      whatWeDo: 'What Parla Digital does for your brand',
      whatWeDoDesc: 'We are a digital marketing agency that combines strategy, content, and performance to generate real results: more visibility, more relationships, and more sales.',
      whyChoose: 'Why choose Parla Digital?',
      testimonialText: 'Parla Digital helped us organize our online presence, improve SEO, and professionalize our campaigns. Today we have more qualified leads and a website that truly reflects our firm.',
      testimonialAuthor: 'Luana Basilio',
      testimonialRole: 'Partner Attorney at Rea & Basilio Law Firm',
      ctaTitle: 'Need to boost your business?',
      ctaSubtitle: 'Maximize your results with a custom-made digital marketing strategy for your company.',
      ctaButton: 'Talk to Us',
      ctaText: 'Just contact our team, share your business goals, and we\'ll design together a clear and actionable plan.',
      services: [
        {
          title: 'Inbound Marketing',
          description: 'We attract, engage, and nurture your target audience with relevant content, SEO, and consistent social media presence.',
          icon: Target,
          link: '/servicos/inbound-marketing',
          image: inboundImage,
        },
        {
          title: 'Outbound Marketing',
          description: 'We create active approaches, targeted campaigns, and structured prospecting to reach the right customers.',
          icon: TrendingUp,
          link: '/servicos/outbound-marketing',
          image: outboundImage,
        },
        {
          title: 'Paid Traffic',
          description: 'Strategic advertising campaigns on Google, Meta, and LinkedIn to generate qualified leads and increase your sales.',
          icon: DollarSign,
          link: '/servicos/trafego-pago',
          image: paidAdsImage,
        },
        {
          title: 'IVR & WhatsApp Chatbot',
          description: 'Automate and organize your company\'s customer service with quick responses, intelligent routing, and 24/7 availability.',
          icon: MessageSquare,
          link: '/servicos/ura-chatbot',
          image: chatbotImage,
        },
        {
          title: 'Websites & SEO',
          description: 'We develop professional websites and SEO optimizations for your company to be found and generate opportunities.',
          icon: Zap,
          link: '/servicos/sites-seo',
          image: sitesImage,
        },
        {
          title: 'M2M & IoT Frontends',
          description: 'Custom interfaces for M2M and IoT platforms, with charts and dashboards tailored to your devices.',
          icon: Code,
          link: '/servicos/frontends-iot',
          image: iotImage,
        },
        {
          title: 'Creative Design',
          description: 'Visual identity, graphic pieces, and digital materials to strengthen your brand at every touchpoint.',
          icon: Palette,
          link: '/servicos/design-criativo',
          image: designImage,
        },
      ],
      reasons: [
        'Personalized strategy for your business model',
        'Team focused on results and long-term relationships',
        'Close, transparent, and consultative service',
        'Integrated solutions: content, media, technology, and design',
      ],
    },
    es: {
      whatWeDo: 'Lo que Parla Digital hace por su marca',
      whatWeDoDesc: 'Somos una agencia de marketing digital que combina estrategia, contenido y rendimiento para generar resultados reales: más visibilidad, más relaciones y más ventas.',
      whyChoose: '¿Por qué elegir Parla Digital?',
      testimonialText: 'Parla Digital nos ayudó a organizar nuestra presencia en línea, mejorar el SEO y profesionalizar nuestras campañas. Hoy tenemos más clientes potenciales calificados y un sitio web que realmente refleja nuestro despacho.',
      testimonialAuthor: 'Luana Basilio',
      testimonialRole: 'Abogada socia de Rea & Basilio Abogadas',
      ctaTitle: '¿Necesita impulsar su negocio?',
      ctaSubtitle: 'Maximice sus resultados con una estrategia de marketing digital hecha a medida para su empresa.',
      ctaButton: 'Hable con Nosotros',
      ctaText: 'Solo póngase en contacto con nuestro equipo, comparta sus objetivos comerciales y diseñaremos juntos un plan de acción claro y ejecutable.',
      services: [
        {
          title: 'Inbound Marketing',
          description: 'Atraemos, involucramos y nutrimos a su público objetivo con contenido relevante, SEO y presencia consistente en redes sociales.',
          icon: Target,
          link: '/servicos/inbound-marketing',
          image: inboundImage,
        },
        {
          title: 'Outbound Marketing',
          description: 'Creamos enfoques activos, campañas dirigidas y prospección estructurada para llegar a los clientes correctos.',
          icon: TrendingUp,
          link: '/servicos/outbound-marketing',
          image: outboundImage,
        },
        {
          title: 'Tráfico Pago',
          description: 'Campañas de anuncios estratégicas en Google, Meta y LinkedIn para generar leads calificados y aumentar sus ventas.',
          icon: DollarSign,
          link: '/servicos/trafego-pago',
          image: paidAdsImage,
        },
        {
          title: 'IVR & Chatbot de WhatsApp',
          description: 'Automatice y organice el servicio al cliente de su empresa con respuestas rápidas, enrutamiento inteligente y disponibilidad 24/7.',
          icon: MessageSquare,
          link: '/servicos/ura-chatbot',
          image: chatbotImage,
        },
        {
          title: 'Sitios Web & SEO',
          description: 'Desarrollamos sitios web profesionales y optimizaciones SEO para que su empresa sea encontrada y genere oportunidades.',
          icon: Zap,
          link: '/servicos/sites-seo',
          image: sitesImage,
        },
        {
          title: 'Frontends M2M & IoT',
          description: 'Interfaces personalizadas para plataformas M2M e IoT, con gráficos y paneles adaptados a sus dispositivos.',
          icon: Code,
          link: '/servicos/frontends-iot',
          image: iotImage,
        },
        {
          title: 'Diseño Creativo',
          description: 'Identidad visual, piezas gráficas y materiales digitales para fortalecer su marca en cada punto de contacto.',
          icon: Palette,
          link: '/servicos/design-criativo',
          image: designImage,
        },
      ],
      reasons: [
        'Estrategia personalizada para su modelo de negocio',
        'Equipo enfocado en resultados y relaciones a largo plazo',
        'Servicio cercano, transparente y consultivo',
        'Soluciones integradas: contenido, medios, tecnología y diseño',
      ],
    },
  };

  const pageContent = content[language];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-orange overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-black/70 md:bg-black/60" />
        <div className="relative container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 md:mb-8">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button size="lg" asChild className="w-full sm:w-auto bg-white text-primary hover:bg-white/90">
                <Link to="/contato">
                  {t('hero.cta.primary')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white/10">
                <Link to="#servicos">
                  {t('hero.cta.secondary')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{pageContent.whatWeDo}</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
              {pageContent.whatWeDoDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {pageContent.services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group hover:shadow-orange transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="mb-4 h-48 rounded-lg overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex items-center mb-4">
                      <div className="p-3 rounded-lg bg-primary-light">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Link 
                      to={service.link}
                      className="inline-flex items-center text-primary hover:text-primary-hover font-medium"
                    >
                      {t('common.learn_more')}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">{pageContent.whyChoose}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {pageContent.reasons.map((reason, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                </div>
                <p className="ml-4 text-base sm:text-lg">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-8">
              <svg className="h-12 w-12 text-primary mx-auto" fill="currentColor" viewBox="0 0 32 32">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
            </div>
            <blockquote className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 italic">
              "{pageContent.testimonialText}"
            </blockquote>
            <div>
              <p className="font-bold">{pageContent.testimonialAuthor}</p>
              <p className="text-muted-foreground">{pageContent.testimonialRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-orange relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            {pageContent.ctaTitle}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8 max-w-2xl mx-auto">
            {pageContent.ctaSubtitle}
          </p>
          <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90 shadow-lg">
            <Link to="/contato">
              {pageContent.ctaButton}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <p className="mt-6 text-white/80 max-w-2xl mx-auto">
            {pageContent.ctaText}
          </p>
        </div>
      </section>
    </div>
  );
}
