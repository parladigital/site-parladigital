import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { CheckCircle2, TrendingUp, Target, BarChart3 } from "lucide-react";
import paidAdsImage from "@/assets/paid-ads-dashboard.jpg";

const TrafegoPago = () => {
  const { language } = useLanguage();

  const content = {
    pt: {
      hero: {
        title: "Tráfego Pago – Atraia clientes qualificados com precisão",
        subtitle: "Campanhas de anúncios pagos estratégicas para impulsionar suas vendas e maximizar o retorno sobre investimento.",
      },
      whatIs: {
        title: "O que é Tráfego Pago?",
        description: "Tráfego Pago é a estratégia de investir em anúncios online para atrair visitantes qualificados para o seu site, landing page ou perfis sociais. Com as plataformas certas e segmentação precisa, você alcança exatamente quem tem interesse no que você oferece, no momento certo.",
        description2: "Na Parla Digital, gerenciamos suas campanhas de mídia paga com foco total em ROI (retorno sobre investimento), otimizando cada centavo investido para gerar leads, vendas e crescimento sustentável.",
      },
      platforms: {
        title: "Plataformas que trabalhamos",
        items: [
          "Google Ads (Pesquisa, Display, YouTube, Shopping, Performance Max)",
          "Meta Ads (Facebook e Instagram)",
          "LinkedIn Ads (campanhas B2B)",
          "TikTok Ads",
          "Pinterest Ads",
          "Twitter/X Ads"
        ]
      },
      howWeWork: {
        title: "Como trabalhamos",
        pillars: [
          {
            title: "Estratégia e Planejamento",
            items: [
              "Definição de objetivos (awareness, conversão, vendas)",
              "Análise de público-alvo e personas",
              "Estudo de concorrência",
              "Definição de KPIs e metas",
              "Planejamento de budget e distribuição por canal"
            ]
          },
          {
            title: "Execução e Gestão de Campanhas",
            items: [
              "Criação de anúncios (copy + design)",
              "Configuração de campanhas e grupos de anúncios",
              "Segmentação avançada (demográfica, comportamental, remarketing)",
              "Testes A/B de criativos e mensagens",
              "Configuração de conversões e pixel tracking",
              "Otimização de lances e budget",
              "Monitoramento diário de performance"
            ]
          },
          {
            title: "Análise e Otimização Contínua",
            items: [
              "Relatórios de performance (semanal/mensal)",
              "Análise de métricas (CTR, CPC, CPL, CPA, ROAS)",
              "Identificação de oportunidades de melhoria",
              "Otimização de campanhas baseada em dados",
              "Recomendações estratégicas",
              "Escalabilidade das campanhas vencedoras"
            ]
          }
        ]
      },
      campaignTypes: {
        title: "Tipos de Campanhas",
        google: {
          title: "Google Ads",
          items: [
            "Campanhas de Pesquisa (Search): apareça quando clientes procuram por você",
            "Campanhas de Display: alcance visual em milhares de sites",
            "YouTube Ads: vídeos que impactam e convertem",
            "Shopping: mostre seus produtos diretamente na busca do Google",
            "Performance Max: campanhas automatizadas em todos os canais Google"
          ]
        },
        meta: {
          title: "Meta Ads (Facebook/Instagram)",
          items: [
            "Campanhas de reconhecimento de marca",
            "Tráfego para site ou landing page",
            "Engajamento e interações",
            "Geração de leads (formulários nativos)",
            "Conversões e vendas",
            "Remarketing dinâmico"
          ]
        },
        linkedin: {
          title: "LinkedIn Ads",
          items: [
            "Geração de leads B2B qualificados",
            "Promoção de conteúdo (whitepapers, webinars)",
            "Brand awareness corporativo",
            "Recrutamento e employer branding"
          ]
        }
      },
      whyInvest: {
        title: "Por que investir em Tráfego Pago?",
        benefits: [
          "Resultados rápidos e mensuráveis",
          "Alcance segmentado e preciso",
          "Controle total sobre investimento",
          "Escalabilidade conforme performance",
          "Complementa estratégias orgânicas",
          "Remarketing para recuperar visitantes",
          "Testes rápidos de produtos/ofertas",
          "ROI transparente e rastreável"
        ]
      },
      forWhom: {
        title: "Para quem é indicado?",
        items: [
          "E-commerces que querem aumentar vendas online",
          "Empresas B2B em busca de leads qualificados",
          "Negócios locais que precisam de visibilidade",
          "Lançamentos de produtos ou serviços",
          "Empresas que querem validar ofertas rapidamente",
          "Marcas em crescimento acelerado"
        ]
      },
      cta: {
        title: "Pronto para gerar resultados?",
        description: "Fale com a Parla Digital e comece a gerar resultados com Tráfego Pago profissional.",
        button: "Solicitar orçamento"
      }
    },
    en: {
      hero: {
        title: "Paid Traffic – Attract qualified customers with precision",
        subtitle: "Strategic paid advertising campaigns to boost your sales and maximize return on investment.",
      },
      whatIs: {
        title: "What is Paid Traffic?",
        description: "Paid Traffic is the strategy of investing in online ads to attract qualified visitors to your website, landing page, or social profiles. With the right platforms and precise targeting, you reach exactly those interested in what you offer, at the right time.",
        description2: "At Parla Digital, we manage your paid media campaigns with total focus on ROI (return on investment), optimizing every cent invested to generate leads, sales, and sustainable growth.",
      },
      platforms: {
        title: "Platforms we work with",
        items: [
          "Google Ads (Search, Display, YouTube, Shopping, Performance Max)",
          "Meta Ads (Facebook and Instagram)",
          "LinkedIn Ads (B2B campaigns)",
          "TikTok Ads",
          "Pinterest Ads",
          "Twitter/X Ads"
        ]
      },
      howWeWork: {
        title: "How we work",
        pillars: [
          {
            title: "Strategy and Planning",
            items: [
              "Goal definition (awareness, conversion, sales)",
              "Target audience and persona analysis",
              "Competitive research",
              "KPI and goal definition",
              "Budget planning and channel distribution"
            ]
          },
          {
            title: "Campaign Execution and Management",
            items: [
              "Ad creation (copy + design)",
              "Campaign and ad group setup",
              "Advanced targeting (demographic, behavioral, remarketing)",
              "A/B testing of creatives and messages",
              "Conversion and pixel tracking setup",
              "Bid and budget optimization",
              "Daily performance monitoring"
            ]
          },
          {
            title: "Continuous Analysis and Optimization",
            items: [
              "Performance reports (weekly/monthly)",
              "Metrics analysis (CTR, CPC, CPL, CPA, ROAS)",
              "Opportunity identification for improvement",
              "Data-driven campaign optimization",
              "Strategic recommendations",
              "Winning campaign scalability"
            ]
          }
        ]
      },
      campaignTypes: {
        title: "Campaign Types",
        google: {
          title: "Google Ads",
          items: [
            "Search Campaigns: appear when customers search for you",
            "Display Campaigns: visual reach across thousands of sites",
            "YouTube Ads: videos that impact and convert",
            "Shopping: show your products directly in Google search",
            "Performance Max: automated campaigns across all Google channels"
          ]
        },
        meta: {
          title: "Meta Ads (Facebook/Instagram)",
          items: [
            "Brand awareness campaigns",
            "Traffic to website or landing page",
            "Engagement and interactions",
            "Lead generation (native forms)",
            "Conversions and sales",
            "Dynamic remarketing"
          ]
        },
        linkedin: {
          title: "LinkedIn Ads",
          items: [
            "Qualified B2B lead generation",
            "Content promotion (whitepapers, webinars)",
            "Corporate brand awareness",
            "Recruitment and employer branding"
          ]
        }
      },
      whyInvest: {
        title: "Why invest in Paid Traffic?",
        benefits: [
          "Fast and measurable results",
          "Targeted and precise reach",
          "Total control over investment",
          "Scalability based on performance",
          "Complements organic strategies",
          "Remarketing to recover visitors",
          "Fast product/offer testing",
          "Transparent and trackable ROI"
        ]
      },
      forWhom: {
        title: "Who is it for?",
        items: [
          "E-commerce wanting to increase online sales",
          "B2B companies seeking qualified leads",
          "Local businesses needing visibility",
          "Product or service launches",
          "Companies wanting to quickly validate offers",
          "Brands in accelerated growth"
        ]
      },
      cta: {
        title: "Ready to generate results?",
        description: "Talk to Parla Digital and start generating results with professional Paid Traffic.",
        button: "Request quote"
      }
    },
    es: {
      hero: {
        title: "Tráfico Pago – Atraiga clientes calificados con precisión",
        subtitle: "Campañas de anuncios pagos estratégicas para impulsar sus ventas y maximizar el retorno de inversión.",
      },
      whatIs: {
        title: "¿Qué es el Tráfico Pago?",
        description: "El Tráfico Pago es la estrategia de invertir en anuncios online para atraer visitantes calificados a su sitio web, landing page o perfiles sociales. Con las plataformas adecuadas y segmentación precisa, alcanza exactamente a quienes tienen interés en lo que ofrece, en el momento correcto.",
        description2: "En Parla Digital, gestionamos sus campañas de medios pagos con enfoque total en ROI (retorno de inversión), optimizando cada centavo invertido para generar leads, ventas y crecimiento sostenible.",
      },
      platforms: {
        title: "Plataformas con las que trabajamos",
        items: [
          "Google Ads (Búsqueda, Display, YouTube, Shopping, Performance Max)",
          "Meta Ads (Facebook e Instagram)",
          "LinkedIn Ads (campañas B2B)",
          "TikTok Ads",
          "Pinterest Ads",
          "Twitter/X Ads"
        ]
      },
      howWeWork: {
        title: "Cómo trabajamos",
        pillars: [
          {
            title: "Estrategia y Planificación",
            items: [
              "Definición de objetivos (awareness, conversión, ventas)",
              "Análisis de público objetivo y personas",
              "Estudio de competencia",
              "Definición de KPIs y metas",
              "Planificación de presupuesto y distribución por canal"
            ]
          },
          {
            title: "Ejecución y Gestión de Campañas",
            items: [
              "Creación de anuncios (copy + diseño)",
              "Configuración de campañas y grupos de anuncios",
              "Segmentación avanzada (demográfica, conductual, remarketing)",
              "Pruebas A/B de creativos y mensajes",
              "Configuración de conversiones y pixel tracking",
              "Optimización de pujas y presupuesto",
              "Monitoreo diario de rendimiento"
            ]
          },
          {
            title: "Análisis y Optimización Continua",
            items: [
              "Informes de rendimiento (semanal/mensual)",
              "Análisis de métricas (CTR, CPC, CPL, CPA, ROAS)",
              "Identificación de oportunidades de mejora",
              "Optimización de campañas basada en datos",
              "Recomendaciones estratégicas",
              "Escalabilidad de campañas ganadoras"
            ]
          }
        ]
      },
      campaignTypes: {
        title: "Tipos de Campañas",
        google: {
          title: "Google Ads",
          items: [
            "Campañas de Búsqueda (Search): aparezca cuando los clientes lo buscan",
            "Campañas de Display: alcance visual en miles de sitios",
            "YouTube Ads: videos que impactan y convierten",
            "Shopping: muestre sus productos directamente en la búsqueda de Google",
            "Performance Max: campañas automatizadas en todos los canales de Google"
          ]
        },
        meta: {
          title: "Meta Ads (Facebook/Instagram)",
          items: [
            "Campañas de reconocimiento de marca",
            "Tráfico a sitio web o landing page",
            "Engagement e interacciones",
            "Generación de leads (formularios nativos)",
            "Conversiones y ventas",
            "Remarketing dinámico"
          ]
        },
        linkedin: {
          title: "LinkedIn Ads",
          items: [
            "Generación de leads B2B calificados",
            "Promoción de contenido (whitepapers, webinars)",
            "Brand awareness corporativo",
            "Reclutamiento y employer branding"
          ]
        }
      },
      whyInvest: {
        title: "¿Por qué invertir en Tráfico Pago?",
        benefits: [
          "Resultados rápidos y medibles",
          "Alcance segmentado y preciso",
          "Control total sobre la inversión",
          "Escalabilidad según rendimiento",
          "Complementa estrategias orgánicas",
          "Remarketing para recuperar visitantes",
          "Pruebas rápidas de productos/ofertas",
          "ROI transparente y rastreable"
        ]
      },
      forWhom: {
        title: "¿Para quién está indicado?",
        items: [
          "E-commerces que quieren aumentar ventas online",
          "Empresas B2B en busca de leads calificados",
          "Negocios locales que necesitan visibilidad",
          "Lanzamientos de productos o servicios",
          "Empresas que quieren validar ofertas rápidamente",
          "Marcas en crecimiento acelerado"
        ]
      },
      cta: {
        title: "¿Listo para generar resultados?",
        description: "Hable con Parla Digital y comience a generar resultados con Tráfico Pago profesional.",
        button: "Solicitar presupuesto"
      }
    }
  };

  const t = content[language] || content.pt;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] sm:h-[500px] flex items-center justify-center text-center px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${paidAdsImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-white px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">{t.hero.title}</h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-gray-200">{t.hero.subtitle}</p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link to="/contato">{t.cta.button}</Link>
          </Button>
        </div>
      </section>

      {/* O que é Tráfego Pago */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 md:mb-6 text-center">{t.whatIs.title}</h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-4 leading-relaxed">
            {t.whatIs.description}
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t.whatIs.description2}
          </p>
        </div>
      </section>

      {/* Plataformas */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 text-center">{t.platforms.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {t.platforms.items.map((platform, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <Target className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <p className="font-medium">{platform}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 text-center">{t.howWeWork.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {t.howWeWork.pillars.map((pillar, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    {index === 0 && <TrendingUp className="w-8 h-8 text-primary" />}
                    {index === 1 && <Target className="w-8 h-8 text-primary" />}
                    {index === 2 && <BarChart3 className="w-8 h-8 text-primary" />}
                    <h3 className="text-xl font-bold">{pillar.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {pillar.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tipos de Campanhas */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.campaignTypes.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Google Ads */}
            <Card className="border-2">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">{t.campaignTypes.google.title}</h3>
                <ul className="space-y-3">
                  {t.campaignTypes.google.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Meta Ads */}
            <Card className="border-2">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">{t.campaignTypes.meta.title}</h3>
                <ul className="space-y-3">
                  {t.campaignTypes.meta.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* LinkedIn Ads */}
            <Card className="border-2">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">{t.campaignTypes.linkedin.title}</h3>
                <ul className="space-y-3">
                  {t.campaignTypes.linkedin.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Por que investir */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.whyInvest.title}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.whyInvest.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para quem é indicado */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">{t.forWhom.title}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.forWhom.items.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <Target className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.cta.title}</h2>
          <p className="text-xl mb-8 opacity-90">{t.cta.description}</p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link to="/contato">{t.cta.button}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default TrafegoPago;
