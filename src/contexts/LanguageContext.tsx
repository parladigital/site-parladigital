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
    
    // Services Menu
    'services.inbound': 'Inbound Marketing',
    'services.outbound': 'Outbound Marketing',
    'services.paidtraffic': 'Tráfego Pago',
    'services.ura': 'URA & Whatsapp Chatbot',
    'services.sites': 'Sites & SEO',
    'services.frontends': 'Frontends M2M & IoT',
    'services.design': 'Design Criativo',
    
    // Home Hero
    'hero.title': 'Marketing digital simples, direto e focado em resultado',
    'hero.subtitle': 'Estratégia, criatividade e dados para impulsionar suas vendas e a presença da sua marca na internet.',
    'hero.cta.primary': 'Converse com a Parla Digital',
    'hero.cta.secondary': 'Ver soluções',
    
    // Common
    'common.learn_more': 'Saiba mais',
    'common.contact': 'Entrar em contato',
    'common.request_quote': 'Solicitar orçamento',
    
    // Outbound Marketing
    'outbound.hero.title': 'Outbound Marketing – Chegue até os clientes certos',
    'outbound.hero.subtitle': 'Estruturamos ações ativas de prospecção B2B e B2C, usando dados para identificar leads qualificados e impulsionar vendas.',
    'outbound.benefits.title': 'Por que investir em Outbound Marketing?',
    'outbound.benefit1.title': 'Controle sobre quem você aborda',
    'outbound.benefit1.description': 'Você define o perfil ideal de cliente e vai atrás dele ativamente.',
    'outbound.benefit2.title': 'Escalabilidade das vendas',
    'outbound.benefit2.description': 'Estruture um processo comercial que pode crescer de forma previsível.',
    'outbound.benefit3.title': 'Redução do ciclo de vendas',
    'outbound.benefit3.description': 'Abordagem direta acelera o processo de conversão.',
    'outbound.services.title': 'Nossos serviços de Outbound Marketing',
    'outbound.service1.title': 'Prospecção B2B',
    'outbound.service1.description': 'Identificação e abordagem de empresas com fit ideal para seu negócio.',
    'outbound.service2.title': 'Cold Email & LinkedIn Outreach',
    'outbound.service2.description': 'Sequências de e-mails e mensagens no LinkedIn com copy persuasivo.',
    'outbound.service3.title': 'Enriquecimento de base',
    'outbound.service3.description': 'Qualificação e atualização de dados dos seus leads e prospects.',
    'outbound.service4.title': 'SDR as a Service',
    'outbound.service4.description': 'Equipe terceirizada de pré-vendas focada em qualificação de leads.',
    'outbound.cta.title': 'Pronto para acelerar suas vendas?',
    'outbound.cta.subtitle': 'Fale com a Parla Digital e estruture uma operação de Outbound Marketing eficiente.',
    
    // URA & Chatbot
    'ura.hero.title': 'URA Telefônica & Whatsapp Chatbot',
    'ura.hero.subtitle': 'Atendimento ágil e organizado 24/7, integrando telefone e WhatsApp para melhorar a experiência do cliente.',
    'ura.benefits.title': 'Vantagens de URA e Chatbot',
    'ura.benefit1.title': 'Disponibilidade 24/7',
    'ura.benefit1.description': 'Seus clientes recebem respostas a qualquer hora do dia.',
    'ura.benefit2.title': 'Redução de custo operacional',
    'ura.benefit2.description': 'Automatize atendimentos frequentes e libere sua equipe para demandas complexas.',
    'ura.benefit3.title': 'Integração com sistemas',
    'ura.benefit3.description': 'Conecte com CRM, ERP e outras plataformas para automação completa.',
    'ura.services.title': 'Nossos serviços de URA e Chatbot',
    'ura.service1.title': 'URA Telefônica Inteligente',
    'ura.service1.description': 'Sistema de resposta automática com menu interativo e roteamento inteligente.',
    'ura.service2.title': 'Chatbot para WhatsApp',
    'ura.service2.description': 'Atendimento automatizado via WhatsApp Business API com respostas instantâneas.',
    'ura.service3.title': 'Integração com CRM',
    'ura.service3.description': 'Sincronização automática de conversas e dados com seu sistema de gestão.',
    'ura.service4.title': 'Relatórios e Analytics',
    'ura.service4.description': 'Dashboards completos para monitorar performance do atendimento.',
    'ura.cta.title': 'Melhore seu atendimento agora',
    'ura.cta.subtitle': 'Fale com a Parla Digital e implemente soluções inteligentes de atendimento.',
    
    // Sites & SEO
    'sites.hero.title': 'Sites profissionais & SEO',
    'sites.hero.subtitle': 'Sua empresa bem posicionada na internet com sites rápidos, responsivos e otimizados para conversão e busca orgânica.',
    'sites.benefits.title': 'Por que ter um site profissional com SEO?',
    'sites.benefit1.title': 'Presença online profissional',
    'sites.benefit1.description': 'Transmita credibilidade e profissionalismo para seus clientes.',
    'sites.benefit2.title': 'Geração de leads orgânicos',
    'sites.benefit2.description': 'Apareça no Google quando potenciais clientes procuram seus serviços.',
    'sites.benefit3.title': 'Controle total da experiência',
    'sites.benefit3.description': 'Crie a jornada ideal para converter visitantes em clientes.',
    'sites.services.title': 'Nossos serviços de Sites e SEO',
    'sites.service1.title': 'Desenvolvimento de Sites',
    'sites.service1.description': 'Sites institucionais, landing pages e e-commerce com design moderno.',
    'sites.service2.title': 'SEO On-Page',
    'sites.service2.description': 'Otimização técnica, conteúdo e estrutura para ranquear no Google.',
    'sites.service3.title': 'SEO Local',
    'sites.service3.description': 'Apareça nas buscas locais e no Google Maps da sua região.',
    'sites.service4.title': 'Auditoria SEO',
    'sites.service4.description': 'Análise completa do seu site com plano de ação para melhorias.',
    'sites.cta.title': 'Pronto para aparecer no Google?',
    'sites.cta.subtitle': 'Fale com a Parla Digital e construa sua presença online estratégica.',
    
    // Frontends IoT
    'iot.hero.title': 'Frontends para Plataformas M2M & IoT',
    'iot.hero.subtitle': 'Interfaces sob medida para dispositivos conectados, dashboards de monitoramento e sistemas de gestão IoT.',
    'iot.benefits.title': 'Por que investir em frontends customizados?',
    'iot.benefit1.title': 'Visualização de dados em tempo real',
    'iot.benefit1.description': 'Monitore e controle seus dispositivos com dashboards intuitivos.',
    'iot.benefit2.title': 'Experiência personalizada',
    'iot.benefit2.description': 'Interface adaptada às necessidades específicas do seu negócio.',
    'iot.benefit3.title': 'Integração com APIs',
    'iot.benefit3.description': 'Conecte com qualquer plataforma ou protocolo IoT.',
    'iot.services.title': 'Nossos serviços de Frontends IoT',
    'iot.service1.title': 'Dashboards de Monitoramento',
    'iot.service1.description': 'Visualização em tempo real de dados de sensores e dispositivos.',
    'iot.service2.title': 'Aplicações Web Progressive',
    'iot.service2.description': 'PWAs que funcionam offline e em qualquer dispositivo.',
    'iot.service3.title': 'Painéis de Controle',
    'iot.service3.description': 'Interfaces para gerenciar e controlar dispositivos remotamente.',
    'iot.service4.title': 'Integrações Customizadas',
    'iot.service4.description': 'Conecte seu frontend com APIs REST, MQTT, WebSocket e outros protocolos.',
    'iot.cta.title': 'Precisa de um frontend IoT?',
    'iot.cta.subtitle': 'Fale com a Parla Digital e transforme dados em interfaces inteligentes.',
    
    // Design Criativo - Main Page
    'design.hero.title': 'Design Criativo',
    'design.hero.subtitle': 'Do digital ao físico, criamos peças que reforçam a identidade da sua marca e conectam o visual à estratégia.',
    'design.category.digital.title': 'Presença Digital & Social',
    'design.category.digital.description': 'Designs para impulsionar sua presença online e engajamento nas redes sociais.',
    'design.category.branding.title': 'Branding & Identidade Visual',
    'design.category.branding.description': 'Construa uma marca memorável e coerente em todos os pontos de contato.',
    'design.category.print.title': 'Impressos, Brindes & Embalagens',
    'design.category.print.description': 'Do virtual ao físico: produtos que comunicam sua marca no mundo real.',
    
    // Design Services Names
    'design.service.website_banners': 'Banners para Sites',
    'design.service.thumbnail_designs': 'Thumbnails',
    'design.service.social_media_posts': 'Posts para Redes Sociais',
    'design.service.social_media_reels': 'Reels para Redes Sociais',
    'design.service.social_media_ads': 'Anúncios para Redes Sociais',
    'design.service.facebook_ads': 'Facebook Ads',
    'design.service.carousel': 'Carrossel',
    'design.service.video_editing': 'Edição de Vídeo',
    'design.service.reel_editing': 'Edição de Reels',
    'design.service.motion_graphics': 'Motion Graphics',
    'design.service.logo_design': 'Design de Logo',
    'design.service.tag_slogan': 'Tag e Slogan',
    'design.service.infographics': 'Infográficos',
    'design.service.illustrations': 'Ilustrações',
    'design.service.book_cover': 'Capa de Livro',
    'design.service.ai_designs': 'Designs com IA',
    'design.service.flyers': 'Flyers',
    'design.service.catalogue': 'Catálogos',
    'design.service.printing_label': 'Impressão de Etiquetas',
    'design.service.printing_gifting': 'Brindes Personalizados',
    'design.service.tshirts': 'Camisetas Personalizadas',
    'design.service.coffee_mugs': 'Canecas Personalizadas',
    'design.service.sipper_bottles': 'Garrafinhas Personalizadas',
    'design.service.packaging': 'Embalagens',
    'design.service.old_banners': 'Faixas e Banners',
    'design.service.whisky_glasses': 'Copos Personalizados',
    
    // Design Common
    'design.formats.title': 'Formatos e Entregáveis',
    'design.process.title': 'Como funciona o processo',
    'design.cta.title': 'Pronto para elevar seu design?',
    'design.cta.subtitle': 'Fale com a Parla Digital e transforme suas ideias em realidade visual',
    
    // Website Banners
    'design.websitebanners.title': 'Banners para Sites',
    'design.websitebanners.description': 'Banners impactantes para o topo do seu site que capturam atenção, comunicam sua proposta de valor e direcionam visitantes para ação.',
    'design.websitebanners.formats': 'Full Width Banner|Hero Banner|Slider de Banners|CTA Banners|Mobile-Responsive',
    'design.websitebanners.process': 'Briefing e alinhamento de objetivo|Criação de conceito visual|Revisões e ajustes|Entrega dos arquivos em múltiplos formatos',
    
    // Thumbnail Designs
    'design.thumbnaildesigns.title': 'Design de Thumbnails',
    'design.thumbnaildesigns.description': 'Thumbnails atraentes que aumentam o CTR dos seus vídeos no YouTube, atraem cliques e se destacam nos resultados de busca.',
    'design.thumbnaildesigns.formats': 'YouTube (1280x720)|Vimeo|Thumbnails para Redes Sociais|A/B Testing Variants|PNG de alta resolução',
    'design.thumbnaildesigns.process': 'Análise de concorrentes e tendências|Criação de conceitos|Testes de variações|Entrega otimizada para plataformas',
    
    // Social Media Posts
    'design.socialmediaposts.title': 'Posts para Redes Sociais',
    'design.socialmediaposts.description': 'Posts criativos e estratégicos que engajam sua audiência, reforçam sua identidade visual e geram interação nas redes sociais.',
    'design.socialmediaposts.formats': 'Instagram Feed (1080x1080)|Facebook Posts|LinkedIn Posts|Twitter/X Cards|Stories Templates',
    'design.socialmediaposts.process': 'Planejamento de conteúdo|Criação de templates personalizados|Produção de posts|Entrega em calendário',
    
    // Social Media Reels
    'design.socialmediareels.title': 'Reels para Redes Sociais',
    'design.socialmediareels.description': 'Reels dinâmicos e virais para Instagram, TikTok e outras plataformas, com edição profissional, legendas e efeitos.',
    'design.socialmediareels.formats': 'Instagram Reels (1080x1920)|TikTok Videos|YouTube Shorts|Facebook Reels|Templates editáveis',
    'design.socialmediareels.process': 'Roteiro e storyboard|Gravação ou seleção de material|Edição com motion e legendas|Entrega final otimizada',
    
    // Social Media Ads
    'design.socialmediaads.title': 'Anúncios para Redes Sociais',
    'design.socialmediaads.description': 'Criativos de alta conversão para campanhas pagas em todas as redes sociais, com foco em performance e ROI.',
    'design.socialmediaads.formats': 'Instagram Ads (Feed/Stories)|Facebook Ads (Feed/Stories)|LinkedIn Ads|TikTok Ads|A/B Testing Variants',
    'design.socialmediaads.process': 'Briefing de campanha|Criação de múltiplas variações|Otimização para conversão|Entrega com specs técnicos',
    
    // Facebook Ads
    'design.facebookads.title': 'Facebook Ads',
    'design.facebookads.description': 'Anúncios otimizados especificamente para o ecossistema Facebook/Instagram, seguindo as melhores práticas de performance.',
    'design.facebookads.formats': 'Single Image Ads|Carousel Ads|Collection Ads|Video Ads|Story Ads|Messenger Ads',
    'design.facebookads.process': 'Análise de público-alvo|Criação de variações de teste|Copy e design alinhados|Entrega com recomendações de segmentação',
    
    // Carousel
    'design.carousel.title': 'Carrossel',
    'design.carousel.description': 'Carrosséis interativos para redes sociais que contam histórias, apresentam produtos ou educam sua audiência de forma envolvente.',
    'design.carousel.formats': 'Instagram Carousel (até 10 slides)|LinkedIn Carousel|Facebook Carousel|PDF Swipe Files|Templates editáveis',
    'design.carousel.process': 'Estruturação de conteúdo|Design de slides coesos|Otimização de fluxo narrativo|Entrega em múltiplos formatos',
    
    // Video Editing
    'design.videoediting.title': 'Edição de Vídeo',
    'design.videoediting.description': 'Edição profissional de vídeos para marketing, institucionais, tutoriais e conteúdo de marca com qualidade cinematográfica.',
    'design.videoediting.formats': 'Vídeos para YouTube|Vídeos Institucionais|Video Ads|Tutoriais|Depoimentos|Motion Graphics integrados',
    'design.videoediting.process': 'Revisão de material bruto|Edição e montagem|Correção de cor e áudio|Entrega em resolução HD/4K',
    
    // Reel Editing
    'design.reelediting.title': 'Edição de Reels',
    'design.reelediting.description': 'Edição especializada em reels de alta performance, com trends, transições criativas e otimização para algoritmo.',
    'design.reelediting.formats': 'Instagram Reels|TikTok Videos|YouTube Shorts|Vertical Video Ads|Templates de transição',
    'design.reelediting.process': 'Seleção de melhores takes|Aplicação de trends e efeitos|Legendas e CTA|Entrega otimizada para cada plataforma',
    
    // Motion Graphics
    'design.motiongraphics.title': 'Motion Graphics',
    'design.motiongraphics.description': 'Animações gráficas profissionais para explicar conceitos, apresentar dados e criar vídeos memoráveis de marca.',
    'design.motiongraphics.formats': 'Explainer Videos|Logo Animations|Infográficos Animados|Lower Thirds|Intros e Outros|After Effects Projects',
    'design.motiongraphics.process': 'Storyboard e conceito|Animação frame-by-frame|Sound design e música|Renderização final em múltiplos formatos',
    
    // Logo Design
    'design.logodesign.title': 'Design de Logo',
    'design.logodesign.description': 'Criação de logos únicos e memoráveis que representam a essência da sua marca e funcionam em todos os contextos.',
    'design.logodesign.formats': 'Logo Principal|Versões Simplificadas|Logo Monocromático|Favicon|Manual de Identidade Visual Básico|Arquivos vetoriais (AI, SVG, EPS)',
    'design.logodesign.process': 'Pesquisa de marca e concorrentes|Apresentação de 3 conceitos iniciais|Refinamento do conceito escolhido|Entrega do pacote completo',
    
    // Tag e Slogan
    'design.tagslogan.title': 'Tag e Slogan',
    'design.tagslogan.description': 'Criação de taglines e slogans impactantes que resumem seu posicionamento e ficam na mente do público.',
    'design.tagslogan.formats': 'Tagline Principal|Variações para Campanhas|Versões em múltiplos idiomas|Guidelines de uso|Registro de marca (orientação)',
    'design.tagslogan.process': 'Imersão na marca e valores|Brainstorming criativo|Teste de variações|Seleção e refinamento final',
    
    // Infográficos
    'design.infographics.title': 'Infográficos',
    'design.infographics.description': 'Infográficos que transformam dados complexos em visualizações claras, atraentes e fáceis de compartilhar.',
    'design.infographics.formats': 'Infográfico Vertical|Infográfico Horizontal|Infográfico Interativo (web)|Versões para Redes Sociais|PDF de alta resolução',
    'design.infographics.process': 'Organização de dados e informações|Estruturação visual|Design e iconografia|Entrega em múltiplos formatos',
    
    // Ilustrações
    'design.illustrations.title': 'Ilustrações Personalizadas',
    'design.illustrations.description': 'Ilustrações originais sob medida para sua marca, site, materiais de marketing ou produtos.',
    'design.illustrations.formats': 'Ilustrações Vetoriais|Ilustrações Digitais|Character Design|Iconografia Customizada|Assets para web/app',
    'design.illustrations.process': 'Briefing e referências|Sketches e conceitos|Ilustração final|Entrega em formatos editáveis',
    
    // Capa de Livro
    'design.bookcover.title': 'Design de Capa de Livro',
    'design.bookcover.description': 'Capas de livros profissionais que capturam a essência da obra e se destacam nas prateleiras físicas e digitais.',
    'design.bookcover.formats': 'Capa frontal|Lombada|Quarta capa|Orelhas|E-book Cover|Mockups realistas',
    'design.bookcover.process': 'Leitura de sinopse e briefing|Criação de conceitos visuais|Revisões com autor/editora|Entrega com especificações gráficas',
    
    // Designs com IA
    'design.aidesigns.title': 'Designs com Inteligência Artificial',
    'design.aidesigns.description': 'Exploramos o potencial da IA generativa para criar designs únicos, variações rápidas e conceitos inovadores.',
    'design.aidesigns.formats': 'Imagens geradas por IA|Variações de conceitos|Background removal|Upscaling de imagens|Edições assistidas por IA',
    'design.aidesigns.process': 'Prompting e direção criativa|Geração de opções|Refinamento e edição manual|Entrega de assets finais',
    
    // Flyers
    'design.flyers.title': 'Flyers',
    'design.flyers.description': 'Flyers impressos e digitais que comunicam sua mensagem de forma direta, atraente e eficaz.',
    'design.flyers.formats': 'Flyer A5|Flyer A4|Panfleto|Versão Digital (redes sociais)|PDF para impressão (CMYK)',
    'design.flyers.process': 'Definição de mensagem e público|Criação do layout|Revisões e ajustes|Entrega pronta para impressão',
    
    // Catálogos
    'design.catalogue.title': 'Catálogos',
    'design.catalogue.description': 'Catálogos de produtos e serviços com design profissional, organização clara e foco em conversão.',
    'design.catalogue.formats': 'Catálogo Impresso|Catálogo Digital (PDF interativo)|E-catalog (flipbook)|Versão mobile-friendly|Templates editáveis',
    'design.catalogue.process': 'Estruturação de conteúdo|Design de grid e layout|Diagramação de produtos|Entrega em múltiplos formatos',
    
    // Impressão de Etiquetas
    'design.printinglabel.title': 'Impressão de Etiquetas',
    'design.printinglabel.description': 'Design de etiquetas personalizadas para produtos, embalagens e identificação com acabamento profissional.',
    'design.printinglabel.formats': 'Etiquetas Adesivas|Etiquetas para Produtos|Tags de Preço|Etiquetas Personalizadas|Especificações para gráfica',
    'design.printinglabel.process': 'Definição de formato e material|Criação do design|Prova de cor|Arquivo finalizado para impressão',
    
    // Brindes Personalizados
    'design.printinggifting.title': 'Brindes Personalizados',
    'design.printinggifting.description': 'Design para brindes corporativos que fortalecem sua marca e criam conexão com clientes e parceiros.',
    'design.printinggifting.formats': 'Canetas|Blocos de Notas|Ecobags|Chaveiros|Adesivos|Mockups realistas',
    'design.printinggifting.process': 'Seleção de brindes|Adaptação da identidade visual|Criação de mockups|Arte final para produção',
    
    // Camisetas Personalizadas
    'design.tshirts.title': 'Camisetas Personalizadas',
    'design.tshirts.description': 'Design de estampas criativas para camisetas de eventos, uniformes, merchandising ou coleções de marca.',
    'design.tshirts.formats': 'Estampa Frontal|Estampa Traseira|Estampa de Manga|Mockups 3D|Arquivos para serigrafia/DTG',
    'design.tshirts.process': 'Conceito e tema da estampa|Criação do design|Adaptação para diferentes cores de camiseta|Entrega com especificações técnicas',
    
    // Canecas Personalizadas
    'design.coffeemugs.title': 'Canecas Personalizadas',
    'design.coffeemugs.description': 'Design criativo para canecas personalizadas que transformam o item do dia a dia em peça de branding.',
    'design.coffeemugs.formats': 'Design 360°|Design de Face Única|Design de Alça|Mockups Realistas|Arquivo para sublimação',
    'design.coffeemugs.process': 'Briefing e conceito criativo|Criação adaptada à superfície|Visualização em mockup|Arte final para produção',
    
    // Garrafinhas Personalizadas
    'design.sipperbottles.title': 'Garrafinhas Personalizadas',
    'design.sipperbottles.description': 'Design para squeeze e garrafas personalizadas que promovem sua marca com estilo e utilidade.',
    'design.sipperbottles.formats': 'Layout Cilíndrico|Adesivo de Vinil|Impressão Direta|Mockups 3D|Especificações técnicas',
    'design.sipperbottles.process': 'Escolha do tipo de garrafa|Criação do design adaptado|Prova de cor|Arquivo finalizado para aplicação',
    
    // Embalagens
    'design.packaging.title': 'Design de Embalagens',
    'design.packaging.description': 'Embalagens que protegem o produto e comunicam os valores da marca, criando experiência memorável de unboxing.',
    'design.packaging.formats': 'Caixa de Papelão|Sacola|Envelope Personalizado|Label de Produto|Faca de corte (dieline)',
    'design.packaging.process': 'Definição de formato e material|Criação do design estrutural|Prototipagem virtual|Arte final com especificações técnicas',
    
    // Faixas e Banners
    'design.oldbanners.title': 'Faixas e Banners Impressos',
    'design.oldbanners.description': 'Design de faixas e banners para pontos de venda, eventos e sinalização externa com alta visibilidade.',
    'design.oldbanners.formats': 'Faixa Horizontal|Banner Vertical (X-banner, L-banner)|Backdrop para Eventos|Totem|Arquivo em alta resolução',
    'design.oldbanners.process': 'Definição de dimensões|Criação de layout impactante|Ajustes de legibilidade|Entrega pronta para impressão',
    
    // Copos Personalizados
    'design.whiskyglasses.title': 'Copos Personalizados',
    'design.whiskyglasses.description': 'Design sofisticado para copos e taças personalizadas, ideal para brindes corporativos premium.',
    'design.whiskyglasses.formats': 'Gravação a Laser|Serigrafia|Adesivo Vinílico|Mockups Realistas|Especificações de aplicação',
    'design.whiskyglasses.process': 'Conceito e estilo visual|Adaptação para superfície curva|Visualização em mockup|Arte final para produção',
    
    // Blog - Public
    'blog.title': 'Blog Parla Digital',
    'blog.subtitle': 'Insights de marketing digital para fazer seu negócio crescer',
    'blog.search': 'Buscar posts...',
    'blog.filter': 'Filtrar por categoria',
    'blog.all': 'Todas as Categorias',
    'blog.readMore': 'Ler mais',
    'blog.relatedPosts': 'Posts Relacionados',
    'blog.sharePost': 'Compartilhar este post',
    'blog.noResults': 'Nenhum post encontrado com esses filtros.',
    'blog.backToBlog': 'Voltar ao Blog',
    'blog.author': 'Por',
    'blog.publishedOn': 'Publicado em',
    'blog.readingTime': 'min de leitura',
    'blog.clearFilters': 'Limpar filtros',
    
    // Blog Categories
    'blog.category.inbound': 'Inbound Marketing',
    'blog.category.outbound': 'Outbound Marketing',
    'blog.category.social': 'Redes Sociais',
    'blog.category.seo': 'SEO & Sites',
    'blog.category.chatbot': 'Atendimento & Chatbot',
    'blog.category.design': 'Design & Branding',
    'blog.category.paid': 'Tráfego Pago',
    'blog.category.analytics': 'Analytics & Dados',
    
    // Admin - Authentication
    'admin.login': 'Login',
    'admin.email': 'E-mail',
    'admin.password': 'Senha',
    'admin.loginButton': 'Entrar no CMS',
    'admin.logout': 'Sair',
    'admin.forgotPassword': 'Esqueci minha senha',
    'admin.invalidCredentials': 'E-mail ou senha inválidos',
    'admin.loginError': 'Erro ao fazer login',
    
    // Admin - Dashboard
    'admin.dashboard': 'Painel Administrativo',
    'admin.welcome': 'Bem-vindo ao CMS',
    'admin.posts': 'Posts',
    'admin.totalPosts': 'Total de Posts',
    'admin.publishedPosts': 'Publicados',
    'admin.draftPosts': 'Rascunhos',
    'admin.recentPosts': 'Posts Recentes',
    'admin.viewAll': 'Ver todos',
    
    // Admin - Post Management
    'admin.newPost': 'Novo Post',
    'admin.editPost': 'Editar Post',
    'admin.deletePost': 'Excluir Post',
    'admin.confirmDelete': 'Tem certeza que deseja excluir este post?',
    'admin.deleteSuccess': 'Post excluído com sucesso',
    'admin.deleteError': 'Erro ao excluir post',
    'admin.published': 'Publicado',
    'admin.draft': 'Rascunho',
    'admin.publish': 'Publicar',
    'admin.unpublish': 'Despublicar',
    'admin.saveDraft': 'Salvar Rascunho',
    'admin.cancel': 'Cancelar',
    'admin.save': 'Salvar',
    'admin.saving': 'Salvando...',
    'admin.saved': 'Salvo com sucesso',
    'admin.saveError': 'Erro ao salvar',
    
    // Admin - Post Editor
    'admin.title': 'Título',
    'admin.slug': 'Slug (URL)',
    'admin.category': 'Categoria',
    'admin.excerpt': 'Resumo',
    'admin.content': 'Conteúdo',
    'admin.featuredImage': 'Imagem Destacada',
    'admin.imageUrl': 'URL da Imagem',
    'admin.uploadImage': 'Upload de Imagem',
    'admin.author': 'Autor',
    'admin.language': 'Idioma',
    'admin.status': 'Status',
    'admin.createdAt': 'Criado em',
    'admin.updatedAt': 'Atualizado em',
    'admin.publishedAt': 'Publicado em',
    'admin.preview': 'Pré-visualizar',
    'admin.backToDashboard': 'Voltar ao Painel',
    'admin.selectCategory': 'Selecione uma categoria',
    'admin.selectLanguage': 'Selecione um idioma',
    'admin.selectStatus': 'Selecione o status',
    'admin.required': 'Campo obrigatório',
    'admin.slugHelper': 'URL amigável (ex: meu-post-incrivel)',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Services Menu
    'services.inbound': 'Inbound Marketing',
    'services.outbound': 'Outbound Marketing',
    'services.paidtraffic': 'Paid Traffic',
    'services.ura': 'IVR & Whatsapp Chatbot',
    'services.sites': 'Websites & SEO',
    'services.frontends': 'M2M & IoT Frontends',
    'services.design': 'Creative Design',
    
    // Home Hero
    'hero.title': 'Simple, direct digital marketing focused on results',
    'hero.subtitle': 'Strategy, creativity, and data to boost your sales and your brand\'s online presence.',
    'hero.cta.primary': 'Talk to Parla Digital',
    'hero.cta.secondary': 'View solutions',
    
    // Common
    'common.learn_more': 'Learn more',
    'common.contact': 'Get in touch',
    'common.request_quote': 'Request quote',
    
    // Outbound Marketing
    'outbound.hero.title': 'Outbound Marketing – Reach the Right Customers',
    'outbound.hero.subtitle': 'We structure active B2B and B2C prospecting actions, using data to identify qualified leads and drive sales.',
    'outbound.benefits.title': 'Why invest in Outbound Marketing?',
    'outbound.benefit1.title': 'Control over who you approach',
    'outbound.benefit1.description': 'You define the ideal customer profile and actively pursue them.',
    'outbound.benefit2.title': 'Sales scalability',
    'outbound.benefit2.description': 'Structure a commercial process that can grow predictably.',
    'outbound.benefit3.title': 'Shorter sales cycle',
    'outbound.benefit3.description': 'Direct approach accelerates the conversion process.',
    'outbound.services.title': 'Our Outbound Marketing Services',
    'outbound.service1.title': 'B2B Prospecting',
    'outbound.service1.description': 'Identification and approach of companies with ideal fit for your business.',
    'outbound.service2.title': 'Cold Email & LinkedIn Outreach',
    'outbound.service2.description': 'Email and LinkedIn message sequences with persuasive copy.',
    'outbound.service3.title': 'Database Enrichment',
    'outbound.service3.description': 'Qualification and updating of your leads and prospects data.',
    'outbound.service4.title': 'SDR as a Service',
    'outbound.service4.description': 'Outsourced pre-sales team focused on lead qualification.',
    'outbound.cta.title': 'Ready to accelerate your sales?',
    'outbound.cta.subtitle': 'Talk to Parla Digital and structure an efficient Outbound Marketing operation.',
    
    // URA & Chatbot
    'ura.hero.title': 'IVR & WhatsApp Chatbot',
    'ura.hero.subtitle': 'Fast and organized 24/7 service, integrating phone and WhatsApp to improve customer experience.',
    'ura.benefits.title': 'IVR and Chatbot Advantages',
    'ura.benefit1.title': '24/7 Availability',
    'ura.benefit1.description': 'Your customers get answers at any time of day.',
    'ura.benefit2.title': 'Operational cost reduction',
    'ura.benefit2.description': 'Automate frequent inquiries and free your team for complex demands.',
    'ura.benefit3.title': 'System integration',
    'ura.benefit3.description': 'Connect with CRM, ERP and other platforms for complete automation.',
    'ura.services.title': 'Our IVR and Chatbot Services',
    'ura.service1.title': 'Intelligent Phone IVR',
    'ura.service1.description': 'Automatic response system with interactive menu and smart routing.',
    'ura.service2.title': 'WhatsApp Chatbot',
    'ura.service2.description': 'Automated service via WhatsApp Business API with instant responses.',
    'ura.service3.title': 'CRM Integration',
    'ura.service3.description': 'Automatic synchronization of conversations and data with your management system.',
    'ura.service4.title': 'Reports and Analytics',
    'ura.service4.description': 'Complete dashboards to monitor service performance.',
    'ura.cta.title': 'Improve your service now',
    'ura.cta.subtitle': 'Talk to Parla Digital and implement intelligent service solutions.',
    
    // Sites & SEO
    'sites.hero.title': 'Professional Websites & SEO',
    'sites.hero.subtitle': 'Your business well positioned on the internet with fast, responsive websites optimized for conversion and organic search.',
    'sites.benefits.title': 'Why have a professional website with SEO?',
    'sites.benefit1.title': 'Professional online presence',
    'sites.benefit1.description': 'Convey credibility and professionalism to your customers.',
    'sites.benefit2.title': 'Organic lead generation',
    'sites.benefit2.description': 'Appear on Google when potential customers search for your services.',
    'sites.benefit3.title': 'Full experience control',
    'sites.benefit3.description': 'Create the ideal journey to convert visitors into customers.',
    'sites.services.title': 'Our Website and SEO Services',
    'sites.service1.title': 'Website Development',
    'sites.service1.description': 'Institutional sites, landing pages and e-commerce with modern design.',
    'sites.service2.title': 'On-Page SEO',
    'sites.service2.description': 'Technical optimization, content and structure to rank on Google.',
    'sites.service3.title': 'Local SEO',
    'sites.service3.description': 'Appear in local searches and Google Maps in your region.',
    'sites.service4.title': 'SEO Audit',
    'sites.service4.description': 'Complete analysis of your site with action plan for improvements.',
    'sites.cta.title': 'Ready to appear on Google?',
    'sites.cta.subtitle': 'Talk to Parla Digital and build your strategic online presence.',
    
    // Frontends IoT
    'iot.hero.title': 'Frontends for M2M & IoT Platforms',
    'iot.hero.subtitle': 'Custom interfaces for connected devices, monitoring dashboards and IoT management systems.',
    'iot.benefits.title': 'Why invest in custom frontends?',
    'iot.benefit1.title': 'Real-time data visualization',
    'iot.benefit1.description': 'Monitor and control your devices with intuitive dashboards.',
    'iot.benefit2.title': 'Personalized experience',
    'iot.benefit2.description': 'Interface adapted to your business specific needs.',
    'iot.benefit3.title': 'API integration',
    'iot.benefit3.description': 'Connect with any IoT platform or protocol.',
    'iot.services.title': 'Our IoT Frontend Services',
    'iot.service1.title': 'Monitoring Dashboards',
    'iot.service1.description': 'Real-time visualization of sensor and device data.',
    'iot.service2.title': 'Progressive Web Apps',
    'iot.service2.description': 'PWAs that work offline and on any device.',
    'iot.service3.title': 'Control Panels',
    'iot.service3.description': 'Interfaces to manage and control devices remotely.',
    'iot.service4.title': 'Custom Integrations',
    'iot.service4.description': 'Connect your frontend with REST APIs, MQTT, WebSocket and other protocols.',
    'iot.cta.title': 'Need an IoT frontend?',
    'iot.cta.subtitle': 'Talk to Parla Digital and transform data into intelligent interfaces.',
    
    // Design Criativo - Main Page
    'design.hero.title': 'Creative Design',
    'design.hero.subtitle': 'From digital to physical, we create pieces that reinforce your brand identity and connect visuals to strategy.',
    'design.category.digital.title': 'Digital & Social Presence',
    'design.category.digital.description': 'Designs to boost your online presence and social media engagement.',
    'design.category.branding.title': 'Branding & Visual Identity',
    'design.category.branding.description': 'Build a memorable and consistent brand across all touchpoints.',
    'design.category.print.title': 'Print, Gifts & Packaging',
    'design.category.print.description': 'From virtual to physical: products that communicate your brand in the real world.',
    
    // Design Services Names
    'design.service.website_banners': 'Website Banners',
    'design.service.thumbnail_designs': 'Thumbnails',
    'design.service.social_media_posts': 'Social Media Posts',
    'design.service.social_media_reels': 'Social Media Reels',
    'design.service.social_media_ads': 'Social Media Ads',
    'design.service.facebook_ads': 'Facebook Ads',
    'design.service.carousel': 'Carousel',
    'design.service.video_editing': 'Video Editing',
    'design.service.reel_editing': 'Reel Editing',
    'design.service.motion_graphics': 'Motion Graphics',
    'design.service.logo_design': 'Logo Design',
    'design.service.tag_slogan': 'Tag & Slogan',
    'design.service.infographics': 'Infographics',
    'design.service.illustrations': 'Illustrations',
    'design.service.book_cover': 'Book Cover',
    'design.service.ai_designs': 'AI Designs',
    'design.service.flyers': 'Flyers',
    'design.service.catalogue': 'Catalogues',
    'design.service.printing_label': 'Label Printing',
    'design.service.printing_gifting': 'Personalized Gifts',
    'design.service.tshirts': 'Personalized T-shirts',
    'design.service.coffee_mugs': 'Personalized Mugs',
    'design.service.sipper_bottles': 'Personalized Bottles',
    'design.service.packaging': 'Packaging',
    'design.service.old_banners': 'Banners & Flags',
    'design.service.whisky_glasses': 'Personalized Glasses',
    
    // Design Common
    'design.formats.title': 'Formats and Deliverables',
    'design.process.title': 'How the process works',
    'design.cta.title': 'Ready to elevate your design?',
    'design.cta.subtitle': 'Talk to Parla Digital and turn your ideas into visual reality',
    
    // Website Banners
    'design.websitebanners.title': 'Website Banners',
    'design.websitebanners.description': 'Impactful banners for the top of your website that capture attention, communicate your value proposition and direct visitors to action.',
    'design.websitebanners.formats': 'Full Width Banner|Hero Banner|Slider Banners|CTA Banners|Mobile-Responsive',
    'design.websitebanners.process': 'Briefing and goal alignment|Visual concept creation|Reviews and adjustments|Delivery of files in multiple formats',
    
    // Thumbnail Designs
    'design.thumbnaildesigns.title': 'Thumbnail Design',
    'design.thumbnaildesigns.description': 'Attractive thumbnails that increase your YouTube video CTR, attract clicks and stand out in search results.',
    'design.thumbnaildesigns.formats': 'YouTube (1280x720)|Vimeo|Social Media Thumbnails|A/B Testing Variants|High-resolution PNG',
    'design.thumbnaildesigns.process': 'Competitor and trend analysis|Concept creation|Variation testing|Platform-optimized delivery',
    
    // Social Media Posts
    'design.socialmediaposts.title': 'Social Media Posts',
    'design.socialmediaposts.description': 'Creative and strategic posts that engage your audience, reinforce your visual identity and generate interaction on social media.',
    'design.socialmediaposts.formats': 'Instagram Feed (1080x1080)|Facebook Posts|LinkedIn Posts|Twitter/X Cards|Stories Templates',
    'design.socialmediaposts.process': 'Content planning|Custom template creation|Post production|Calendar delivery',
    
    // Social Media Reels
    'design.socialmediareels.title': 'Social Media Reels',
    'design.socialmediareels.description': 'Dynamic and viral reels for Instagram, TikTok and other platforms, with professional editing, subtitles and effects.',
    'design.socialmediareels.formats': 'Instagram Reels (1080x1920)|TikTok Videos|YouTube Shorts|Facebook Reels|Editable Templates',
    'design.socialmediareels.process': 'Script and storyboard|Recording or material selection|Editing with motion and subtitles|Optimized final delivery',
    
    // Social Media Ads
    'design.socialmediaads.title': 'Social Media Ads',
    'design.socialmediaads.description': 'High-conversion creatives for paid campaigns on all social networks, focused on performance and ROI.',
    'design.socialmediaads.formats': 'Instagram Ads (Feed/Stories)|Facebook Ads (Feed/Stories)|LinkedIn Ads|TikTok Ads|A/B Testing Variants',
    'design.socialmediaads.process': 'Campaign briefing|Creation of multiple variations|Conversion optimization|Delivery with technical specs',
    
    // Facebook Ads
    'design.facebookads.title': 'Facebook Ads',
    'design.facebookads.description': 'Ads specifically optimized for the Facebook/Instagram ecosystem, following performance best practices.',
    'design.facebookads.formats': 'Single Image Ads|Carousel Ads|Collection Ads|Video Ads|Story Ads|Messenger Ads',
    'design.facebookads.process': 'Target audience analysis|Test variation creation|Aligned copy and design|Delivery with targeting recommendations',
    
    // Carousel
    'design.carousel.title': 'Carousel',
    'design.carousel.description': 'Interactive carousels for social media that tell stories, present products or educate your audience engagingly.',
    'design.carousel.formats': 'Instagram Carousel (up to 10 slides)|LinkedIn Carousel|Facebook Carousel|PDF Swipe Files|Editable Templates',
    'design.carousel.process': 'Content structuring|Cohesive slide design|Narrative flow optimization|Delivery in multiple formats',
    
    // Video Editing
    'design.videoediting.title': 'Video Editing',
    'design.videoediting.description': 'Professional video editing for marketing, corporate, tutorials and brand content with cinematic quality.',
    'design.videoediting.formats': 'YouTube Videos|Corporate Videos|Video Ads|Tutorials|Testimonials|Integrated Motion Graphics',
    'design.videoediting.process': 'Raw material review|Editing and assembly|Color and audio correction|HD/4K resolution delivery',
    
    // Reel Editing
    'design.reelediting.title': 'Reel Editing',
    'design.reelediting.description': 'Specialized editing for high-performance reels, with trends, creative transitions and algorithm optimization.',
    'design.reelediting.formats': 'Instagram Reels|TikTok Videos|YouTube Shorts|Vertical Video Ads|Transition Templates',
    'design.reelediting.process': 'Best takes selection|Application of trends and effects|Subtitles and CTA|Platform-optimized delivery',
    
    // Motion Graphics
    'design.motiongraphics.title': 'Motion Graphics',
    'design.motiongraphics.description': 'Professional graphic animations to explain concepts, present data and create memorable brand videos.',
    'design.motiongraphics.formats': 'Explainer Videos|Logo Animations|Animated Infographics|Lower Thirds|Intros and Outros|After Effects Projects',
    'design.motiongraphics.process': 'Storyboard and concept|Frame-by-frame animation|Sound design and music|Final rendering in multiple formats',
    
    // Logo Design
    'design.logodesign.title': 'Logo Design',
    'design.logodesign.description': 'Creation of unique and memorable logos that represent your brand essence and work in all contexts.',
    'design.logodesign.formats': 'Main Logo|Simplified Versions|Monochrome Logo|Favicon|Basic Visual Identity Manual|Vector files (AI, SVG, EPS)',
    'design.logodesign.process': 'Brand and competitor research|Presentation of 3 initial concepts|Refinement of chosen concept|Complete package delivery',
    
    // Tag e Slogan
    'design.tagslogan.title': 'Tag & Slogan',
    'design.tagslogan.description': 'Creation of impactful taglines and slogans that summarize your positioning and stick in the public\'s mind.',
    'design.tagslogan.formats': 'Main Tagline|Campaign Variations|Multi-language Versions|Usage Guidelines|Trademark Registration (guidance)',
    'design.tagslogan.process': 'Brand and values immersion|Creative brainstorming|Variation testing|Final selection and refinement',
    
    // Infográficos
    'design.infographics.title': 'Infographics',
    'design.infographics.description': 'Infographics that transform complex data into clear, attractive and easy-to-share visualizations.',
    'design.infographics.formats': 'Vertical Infographic|Horizontal Infographic|Interactive Infographic (web)|Social Media Versions|High-resolution PDF',
    'design.infographics.process': 'Data and information organization|Visual structuring|Design and iconography|Delivery in multiple formats',
    
    // Ilustrações
    'design.illustrations.title': 'Custom Illustrations',
    'design.illustrations.description': 'Original illustrations tailored to your brand, website, marketing materials or products.',
    'design.illustrations.formats': 'Vector Illustrations|Digital Illustrations|Character Design|Custom Iconography|Web/app Assets',
    'design.illustrations.process': 'Briefing and references|Sketches and concepts|Final illustration|Delivery in editable formats',
    
    // Capa de Livro
    'design.bookcover.title': 'Book Cover Design',
    'design.bookcover.description': 'Professional book covers that capture the essence of the work and stand out on physical and digital shelves.',
    'design.bookcover.formats': 'Front Cover|Spine|Back Cover|Flaps|E-book Cover|Realistic Mockups',
    'design.bookcover.process': 'Synopsis reading and briefing|Visual concept creation|Reviews with author/publisher|Delivery with graphic specifications',
    
    // Designs com IA
    'design.aidesigns.title': 'AI-Powered Designs',
    'design.aidesigns.description': 'We explore the potential of generative AI to create unique designs, quick variations and innovative concepts.',
    'design.aidesigns.formats': 'AI-generated Images|Concept Variations|Background Removal|Image Upscaling|AI-assisted Edits',
    'design.aidesigns.process': 'Prompting and creative direction|Option generation|Manual refinement and editing|Final asset delivery',
    
    // Flyers
    'design.flyers.title': 'Flyers',
    'design.flyers.description': 'Printed and digital flyers that communicate your message directly, attractively and effectively.',
    'design.flyers.formats': 'A5 Flyer|A4 Flyer|Pamphlet|Digital Version (social media)|Print-ready PDF (CMYK)',
    'design.flyers.process': 'Message and audience definition|Layout creation|Reviews and adjustments|Print-ready delivery',
    
    // Catálogos
    'design.catalogue.title': 'Catalogues',
    'design.catalogue.description': 'Product and service catalogues with professional design, clear organization and conversion focus.',
    'design.catalogue.formats': 'Printed Catalogue|Digital Catalogue (interactive PDF)|E-catalog (flipbook)|Mobile-friendly Version|Editable Templates',
    'design.catalogue.process': 'Content structuring|Grid and layout design|Product layout|Delivery in multiple formats',
    
    // Impressão de Etiquetas
    'design.printinglabel.title': 'Label Printing',
    'design.printinglabel.description': 'Custom label design for products, packaging and identification with professional finish.',
    'design.printinglabel.formats': 'Adhesive Labels|Product Labels|Price Tags|Custom Labels|Printing house specifications',
    'design.printinglabel.process': 'Format and material definition|Design creation|Color proof|Print-ready file',
    
    // Brindes Personalizados
    'design.printinggifting.title': 'Personalized Gifts',
    'design.printinggifting.description': 'Design for corporate gifts that strengthen your brand and create connection with customers and partners.',
    'design.printinggifting.formats': 'Pens|Notepads|Eco-bags|Keychains|Stickers|Realistic Mockups',
    'design.printinggifting.process': 'Gift selection|Visual identity adaptation|Mockup creation|Production-ready artwork',
    
    // Camisetas Personalizadas
    'design.tshirts.title': 'Personalized T-shirts',
    'design.tshirts.description': 'Creative print designs for event t-shirts, uniforms, merchandising or brand collections.',
    'design.tshirts.formats': 'Front Print|Back Print|Sleeve Print|3D Mockups|Screen printing/DTG files',
    'design.tshirts.process': 'Print concept and theme|Design creation|Adaptation for different shirt colors|Delivery with technical specifications',
    
    // Canecas Personalizadas
    'design.coffeemugs.title': 'Personalized Mugs',
    'design.coffeemugs.description': 'Creative design for personalized mugs that transform everyday items into branding pieces.',
    'design.coffeemugs.formats': '360° Design|Single Face Design|Handle Design|Realistic Mockups|Sublimation file',
    'design.coffeemugs.process': 'Briefing and creative concept|Surface-adapted creation|Mockup visualization|Production-ready artwork',
    
    // Garrafinhas Personalizadas
    'design.sipperbottles.title': 'Personalized Bottles',
    'design.sipperbottles.description': 'Design for squeeze bottles and personalized bottles that promote your brand with style and utility.',
    'design.sipperbottles.formats': 'Cylindrical Layout|Vinyl Sticker|Direct Printing|3D Mockups|Technical Specifications',
    'design.sipperbottles.process': 'Bottle type selection|Adapted design creation|Color proof|Finalized application file',
    
    // Embalagens
    'design.packaging.title': 'Packaging Design',
    'design.packaging.description': 'Packaging that protects the product and communicates brand values, creating memorable unboxing experience.',
    'design.packaging.formats': 'Cardboard Box|Bag|Personalized Envelope|Product Label|Die-cut (dieline)',
    'design.packaging.process': 'Format and material definition|Structural design creation|Virtual prototyping|Artwork with technical specifications',
    
    // Faixas e Banners
    'design.oldbanners.title': 'Printed Banners & Flags',
    'design.oldbanners.description': 'Banner and flag design for points of sale, events and external signage with high visibility.',
    'design.oldbanners.formats': 'Horizontal Banner|Vertical Banner (X-banner, L-banner)|Event Backdrop|Totem|High-resolution File',
    'design.oldbanners.process': 'Dimension definition|Impactful layout creation|Legibility adjustments|Print-ready delivery',
    
    // Copos Personalizados
    'design.whiskyglasses.title': 'Personalized Glasses',
    'design.whiskyglasses.description': 'Sophisticated design for personalized glasses and cups, ideal for premium corporate gifts.',
    'design.whiskyglasses.formats': 'Laser Engraving|Screen Printing|Vinyl Sticker|Realistic Mockups|Application Specifications',
    'design.whiskyglasses.process': 'Concept and visual style|Curved surface adaptation|Mockup visualization|Production-ready artwork',
    
    // Blog - Public
    'blog.title': 'Parla Digital Blog',
    'blog.subtitle': 'Digital marketing insights to grow your business',
    'blog.search': 'Search posts...',
    'blog.filter': 'Filter by category',
    'blog.all': 'All Categories',
    'blog.readMore': 'Read more',
    'blog.relatedPosts': 'Related Posts',
    'blog.sharePost': 'Share this post',
    'blog.noResults': 'No posts found with these filters.',
    'blog.backToBlog': 'Back to Blog',
    'blog.author': 'By',
    'blog.publishedOn': 'Published on',
    'blog.readingTime': 'min read',
    'blog.clearFilters': 'Clear filters',
    
    // Blog Categories
    'blog.category.inbound': 'Inbound Marketing',
    'blog.category.outbound': 'Outbound Marketing',
    'blog.category.social': 'Social Media',
    'blog.category.seo': 'SEO & Websites',
    'blog.category.chatbot': 'Service & Chatbot',
    'blog.category.design': 'Design & Branding',
    'blog.category.paid': 'Paid Traffic',
    'blog.category.analytics': 'Analytics & Data',
    
    // Admin - Authentication
    'admin.login': 'Login',
    'admin.email': 'Email',
    'admin.password': 'Password',
    'admin.loginButton': 'Login to CMS',
    'admin.logout': 'Logout',
    'admin.forgotPassword': 'Forgot password',
    'admin.invalidCredentials': 'Invalid email or password',
    'admin.loginError': 'Login error',
    
    // Admin - Dashboard
    'admin.dashboard': 'Admin Dashboard',
    'admin.welcome': 'Welcome to CMS',
    'admin.posts': 'Posts',
    'admin.totalPosts': 'Total Posts',
    'admin.publishedPosts': 'Published',
    'admin.draftPosts': 'Drafts',
    'admin.recentPosts': 'Recent Posts',
    'admin.viewAll': 'View all',
    
    // Admin - Post Management
    'admin.newPost': 'New Post',
    'admin.editPost': 'Edit Post',
    'admin.deletePost': 'Delete Post',
    'admin.confirmDelete': 'Are you sure you want to delete this post?',
    'admin.deleteSuccess': 'Post deleted successfully',
    'admin.deleteError': 'Error deleting post',
    'admin.published': 'Published',
    'admin.draft': 'Draft',
    'admin.publish': 'Publish',
    'admin.unpublish': 'Unpublish',
    'admin.saveDraft': 'Save Draft',
    'admin.cancel': 'Cancel',
    'admin.save': 'Save',
    'admin.saving': 'Saving...',
    'admin.saved': 'Saved successfully',
    'admin.saveError': 'Error saving',
    
    // Admin - Post Editor
    'admin.title': 'Title',
    'admin.slug': 'Slug (URL)',
    'admin.category': 'Category',
    'admin.excerpt': 'Excerpt',
    'admin.content': 'Content',
    'admin.featuredImage': 'Featured Image',
    'admin.imageUrl': 'Image URL',
    'admin.uploadImage': 'Upload Image',
    'admin.author': 'Author',
    'admin.language': 'Language',
    'admin.status': 'Status',
    'admin.createdAt': 'Created at',
    'admin.updatedAt': 'Updated at',
    'admin.publishedAt': 'Published at',
    'admin.preview': 'Preview',
    'admin.backToDashboard': 'Back to Dashboard',
    'admin.selectCategory': 'Select a category',
    'admin.selectLanguage': 'Select a language',
    'admin.selectStatus': 'Select status',
    'admin.required': 'Required field',
    'admin.slugHelper': 'Friendly URL (e.g: my-awesome-post)',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Sobre',
    'nav.services': 'Servicios',
    'nav.blog': 'Blog',
    'nav.contact': 'Contacto',
    
    // Services Menu
    'services.inbound': 'Inbound Marketing',
    'services.outbound': 'Outbound Marketing',
    'services.paidtraffic': 'Tráfico Pago',
    'services.ura': 'IVR & Chatbot de Whatsapp',
    'services.sites': 'Sitios Web & SEO',
    'services.frontends': 'Frontends M2M & IoT',
    'services.design': 'Diseño Creativo',
    
    // Home Hero
    'hero.title': 'Marketing digital simple, directo y enfocado en resultados',
    'hero.subtitle': 'Estrategia, creatividad y datos para impulsar sus ventas y la presencia de su marca en internet.',
    'hero.cta.primary': 'Hablar con Parla Digital',
    'hero.cta.secondary': 'Ver soluciones',
    
    // Common
    'common.learn_more': 'Saber más',
    'common.contact': 'Contactar',
    'common.request_quote': 'Solicitar presupuesto',
    
    // Outbound Marketing
    'outbound.hero.title': 'Outbound Marketing – Llegue a los clientes correctos',
    'outbound.hero.subtitle': 'Estructuramos acciones activas de prospección B2B y B2C, usando datos para identificar leads calificados e impulsar ventas.',
    'outbound.benefits.title': '¿Por qué invertir en Outbound Marketing?',
    'outbound.benefit1.title': 'Control sobre a quién aborda',
    'outbound.benefit1.description': 'Usted define el perfil ideal de cliente y lo busca activamente.',
    'outbound.benefit2.title': 'Escalabilidad de ventas',
    'outbound.benefit2.description': 'Estructure un proceso comercial que puede crecer de forma predecible.',
    'outbound.benefit3.title': 'Reducción del ciclo de ventas',
    'outbound.benefit3.description': 'El enfoque directo acelera el proceso de conversión.',
    'outbound.services.title': 'Nuestros servicios de Outbound Marketing',
    'outbound.service1.title': 'Prospección B2B',
    'outbound.service1.description': 'Identificación y abordaje de empresas con fit ideal para su negocio.',
    'outbound.service2.title': 'Cold Email & LinkedIn Outreach',
    'outbound.service2.description': 'Secuencias de emails y mensajes en LinkedIn con copy persuasivo.',
    'outbound.service3.title': 'Enriquecimiento de base',
    'outbound.service3.description': 'Calificación y actualización de datos de sus leads y prospectos.',
    'outbound.service4.title': 'SDR as a Service',
    'outbound.service4.description': 'Equipo tercerizado de preventa enfocado en calificación de leads.',
    'outbound.cta.title': '¿Listo para acelerar sus ventas?',
    'outbound.cta.subtitle': 'Hable con Parla Digital y estructure una operación de Outbound Marketing eficiente.',
    
    // URA & Chatbot
    'ura.hero.title': 'IVR Telefónico & Chatbot de WhatsApp',
    'ura.hero.subtitle': 'Atención ágil y organizada 24/7, integrando teléfono y WhatsApp para mejorar la experiencia del cliente.',
    'ura.benefits.title': 'Ventajas de IVR y Chatbot',
    'ura.benefit1.title': 'Disponibilidad 24/7',
    'ura.benefit1.description': 'Sus clientes reciben respuestas a cualquier hora del día.',
    'ura.benefit2.title': 'Reducción de costo operacional',
    'ura.benefit2.description': 'Automatice atenciones frecuentes y libere su equipo para demandas complejas.',
    'ura.benefit3.title': 'Integración con sistemas',
    'ura.benefit3.description': 'Conecte con CRM, ERP y otras plataformas para automatización completa.',
    'ura.services.title': 'Nuestros servicios de IVR y Chatbot',
    'ura.service1.title': 'IVR Telefónico Inteligente',
    'ura.service1.description': 'Sistema de respuesta automática con menú interactivo y enrutamiento inteligente.',
    'ura.service2.title': 'Chatbot para WhatsApp',
    'ura.service2.description': 'Atención automatizada vía WhatsApp Business API con respuestas instantáneas.',
    'ura.service3.title': 'Integración con CRM',
    'ura.service3.description': 'Sincronización automática de conversaciones y datos con su sistema de gestión.',
    'ura.service4.title': 'Informes y Analytics',
    'ura.service4.description': 'Dashboards completos para monitorear rendimiento de atención.',
    'ura.cta.title': 'Mejore su atención ahora',
    'ura.cta.subtitle': 'Hable con Parla Digital e implemente soluciones inteligentes de atención.',
    
    // Sites & SEO
    'sites.hero.title': 'Sitios web profesionales & SEO',
    'sites.hero.subtitle': 'Su empresa bien posicionada en internet con sitios rápidos, responsivos y optimizados para conversión y búsqueda orgánica.',
    'sites.benefits.title': '¿Por qué tener un sitio profesional con SEO?',
    'sites.benefit1.title': 'Presencia online profesional',
    'sites.benefit1.description': 'Transmita credibilidad y profesionalismo a sus clientes.',
    'sites.benefit2.title': 'Generación de leads orgánicos',
    'sites.benefit2.description': 'Aparezca en Google cuando clientes potenciales buscan sus servicios.',
    'sites.benefit3.title': 'Control total de la experiencia',
    'sites.benefit3.description': 'Cree el viaje ideal para convertir visitantes en clientes.',
    'sites.services.title': 'Nuestros servicios de Sitios y SEO',
    'sites.service1.title': 'Desarrollo de Sitios',
    'sites.service1.description': 'Sitios institucionales, landing pages y e-commerce con diseño moderno.',
    'sites.service2.title': 'SEO On-Page',
    'sites.service2.description': 'Optimización técnica, contenido y estructura para rankear en Google.',
    'sites.service3.title': 'SEO Local',
    'sites.service3.description': 'Aparezca en búsquedas locales y en Google Maps de su región.',
    'sites.service4.title': 'Auditoría SEO',
    'sites.service4.description': 'Análisis completo de su sitio con plan de acción para mejoras.',
    'sites.cta.title': '¿Listo para aparecer en Google?',
    'sites.cta.subtitle': 'Hable con Parla Digital y construya su presencia online estratégica.',
    
    // Frontends IoT
    'iot.hero.title': 'Frontends para Plataformas M2M & IoT',
    'iot.hero.subtitle': 'Interfaces a medida para dispositivos conectados, dashboards de monitoreo y sistemas de gestión IoT.',
    'iot.benefits.title': '¿Por qué invertir en frontends personalizados?',
    'iot.benefit1.title': 'Visualización de datos en tiempo real',
    'iot.benefit1.description': 'Monitoree y controle sus dispositivos con dashboards intuitivos.',
    'iot.benefit2.title': 'Experiencia personalizada',
    'iot.benefit2.description': 'Interfaz adaptada a las necesidades específicas de su negocio.',
    'iot.benefit3.title': 'Integración con APIs',
    'iot.benefit3.description': 'Conecte con cualquier plataforma o protocolo IoT.',
    'iot.services.title': 'Nuestros servicios de Frontends IoT',
    'iot.service1.title': 'Dashboards de Monitoreo',
    'iot.service1.description': 'Visualización en tiempo real de datos de sensores y dispositivos.',
    'iot.service2.title': 'Aplicaciones Web Progressive',
    'iot.service2.description': 'PWAs que funcionan offline y en cualquier dispositivo.',
    'iot.service3.title': 'Paneles de Control',
    'iot.service3.description': 'Interfaces para gestionar y controlar dispositivos remotamente.',
    'iot.service4.title': 'Integraciones Personalizadas',
    'iot.service4.description': 'Conecte su frontend con APIs REST, MQTT, WebSocket y otros protocolos.',
    'iot.cta.title': '¿Necesita un frontend IoT?',
    'iot.cta.subtitle': 'Hable con Parla Digital y transforme datos en interfaces inteligentes.',
    
    // Design Criativo - Main Page
    'design.hero.title': 'Diseño Creativo',
    'design.hero.subtitle': 'De lo digital a lo físico, creamos piezas que refuerzan la identidad de su marca y conectan lo visual a la estrategia.',
    'design.category.digital.title': 'Presencia Digital & Social',
    'design.category.digital.description': 'Diseños para impulsar su presencia online y engagement en redes sociales.',
    'design.category.branding.title': 'Branding & Identidad Visual',
    'design.category.branding.description': 'Construya una marca memorable y coherente en todos los puntos de contacto.',
    'design.category.print.title': 'Impresos, Regalos & Embalajes',
    'design.category.print.description': 'De lo virtual a lo físico: productos que comunican su marca en el mundo real.',
    
    // Design Services Names
    'design.service.website_banners': 'Banners para Sitios',
    'design.service.thumbnail_designs': 'Thumbnails',
    'design.service.social_media_posts': 'Posts para Redes Sociales',
    'design.service.social_media_reels': 'Reels para Redes Sociales',
    'design.service.social_media_ads': 'Anuncios para Redes Sociales',
    'design.service.facebook_ads': 'Facebook Ads',
    'design.service.carousel': 'Carrusel',
    'design.service.video_editing': 'Edición de Video',
    'design.service.reel_editing': 'Edición de Reels',
    'design.service.motion_graphics': 'Motion Graphics',
    'design.service.logo_design': 'Diseño de Logo',
    'design.service.tag_slogan': 'Tag y Slogan',
    'design.service.infographics': 'Infografías',
    'design.service.illustrations': 'Ilustraciones',
    'design.service.book_cover': 'Tapa de Libro',
    'design.service.ai_designs': 'Diseños con IA',
    'design.service.flyers': 'Flyers',
    'design.service.catalogue': 'Catálogos',
    'design.service.printing_label': 'Impresión de Etiquetas',
    'design.service.printing_gifting': 'Regalos Personalizados',
    'design.service.tshirts': 'Camisetas Personalizadas',
    'design.service.coffee_mugs': 'Tazas Personalizadas',
    'design.service.sipper_bottles': 'Botellas Personalizadas',
    'design.service.packaging': 'Embalajes',
    'design.service.old_banners': 'Pancartas y Banners',
    'design.service.whisky_glasses': 'Vasos Personalizados',
    
    // Design Common
    'design.formats.title': 'Formatos y Entregables',
    'design.process.title': 'Cómo funciona el proceso',
    'design.cta.title': '¿Listo para elevar su diseño?',
    'design.cta.subtitle': 'Hable con Parla Digital y transforme sus ideas en realidad visual',
    
    // Copy all design service content from EN version with Spanish translations
    'design.websitebanners.title': 'Banners para Sitios Web',
    'design.websitebanners.description': 'Banners impactantes para el tope de su sitio que capturan atención, comunican su propuesta de valor y dirigen visitantes a la acción.',
    'design.websitebanners.formats': 'Banner Full Width|Hero Banner|Slider de Banners|CTA Banners|Mobile-Responsive',
    'design.websitebanners.process': 'Briefing y alineación de objetivo|Creación de concepto visual|Revisiones y ajustes|Entrega de archivos en múltiples formatos',
    'design.thumbnaildesigns.title': 'Diseño de Thumbnails',
    'design.thumbnaildesigns.description': 'Thumbnails atractivos que aumentan el CTR de sus videos en YouTube, atraen clics y se destacan en resultados de búsqueda.',
    'design.thumbnaildesigns.formats': 'YouTube (1280x720)|Vimeo|Thumbnails para Redes Sociales|A/B Testing Variants|PNG alta resolución',
    'design.thumbnaildesigns.process': 'Análisis de competidores y tendencias|Creación de conceptos|Pruebas de variaciones|Entrega optimizada para plataformas',
    'design.socialmediaposts.title': 'Posts para Redes Sociales',
    'design.socialmediaposts.description': 'Posts creativos y estratégicos que enganchan su audiencia, refuerzan su identidad visual y generan interacción en redes sociales.',
    'design.socialmediaposts.formats': 'Instagram Feed (1080x1080)|Facebook Posts|LinkedIn Posts|Twitter/X Cards|Stories Templates',
    'design.socialmediaposts.process': 'Planificación de contenido|Creación de templates personalizados|Producción de posts|Entrega en calendario',
    'design.socialmediareels.title': 'Reels para Redes Sociales',
    'design.socialmediareels.description': 'Reels dinámicos y virales para Instagram, TikTok y otras plataformas, con edición profesional, subtítulos y efectos.',
    'design.socialmediareels.formats': 'Instagram Reels (1080x1920)|TikTok Videos|YouTube Shorts|Facebook Reels|Templates editables',
    'design.socialmediareels.process': 'Guión y storyboard|Grabación o selección de material|Edición con motion y subtítulos|Entrega final optimizada',
    'design.socialmediaads.title': 'Anuncios para Redes Sociales',
    'design.socialmediaads.description': 'Creativos de alta conversión para campañas pagas en todas las redes sociales, con foco en rendimiento y ROI.',
    'design.socialmediaads.formats': 'Instagram Ads (Feed/Stories)|Facebook Ads (Feed/Stories)|LinkedIn Ads|TikTok Ads|A/B Testing Variants',
    'design.socialmediaads.process': 'Briefing de campaña|Creación de múltiples variaciones|Optimización para conversión|Entrega con especificaciones técnicas',
    'design.facebookads.title': 'Facebook Ads',
    'design.facebookads.description': 'Anuncios optimizados específicamente para el ecosistema Facebook/Instagram, siguiendo mejores prácticas de rendimiento.',
    'design.facebookads.formats': 'Single Image Ads|Carousel Ads|Collection Ads|Video Ads|Story Ads|Messenger Ads',
    'design.facebookads.process': 'Análisis de público objetivo|Creación de variaciones de prueba|Copy y diseño alineados|Entrega con recomendaciones de segmentación',
    'design.carousel.title': 'Carrusel',
    'design.carousel.description': 'Carruseles interactivos para redes sociales que cuentan historias, presentan productos o educan su audiencia de forma envolvente.',
    'design.carousel.formats': 'Instagram Carousel (hasta 10 slides)|LinkedIn Carousel|Facebook Carousel|PDF Swipe Files|Templates editables',
    'design.carousel.process': 'Estructuración de contenido|Diseño de slides cohesivos|Optimización de flujo narrativo|Entrega en múltiples formatos',
    'design.videoediting.title': 'Edición de Video',
    'design.videoediting.description': 'Edición profesional de videos para marketing, institucionales, tutoriales y contenido de marca con calidad cinematográfica.',
    'design.videoediting.formats': 'Videos para YouTube|Videos Institucionales|Video Ads|Tutoriales|Testimonios|Motion Graphics integrados',
    'design.videoediting.process': 'Revisión de material bruto|Edición y montaje|Corrección de color y audio|Entrega en resolución HD/4K',
    'design.reelediting.title': 'Edición de Reels',
    'design.reelediting.description': 'Edición especializada en reels de alto rendimiento, con trends, transiciones creativas y optimización para algoritmo.',
    'design.reelediting.formats': 'Instagram Reels|TikTok Videos|YouTube Shorts|Vertical Video Ads|Templates de transición',
    'design.reelediting.process': 'Selección de mejores tomas|Aplicación de trends y efectos|Subtítulos y CTA|Entrega optimizada para cada plataforma',
    'design.motiongraphics.title': 'Motion Graphics',
    'design.motiongraphics.description': 'Animaciones gráficas profesionales para explicar conceptos, presentar datos y crear videos memorables de marca.',
    'design.motiongraphics.formats': 'Explainer Videos|Logo Animations|Infografías Animadas|Lower Thirds|Intros y Outros|After Effects Projects',
    'design.motiongraphics.process': 'Storyboard y concepto|Animación frame-by-frame|Sound design y música|Renderización final en múltiples formatos',
    'design.logodesign.title': 'Diseño de Logo',
    'design.logodesign.description': 'Creación de logos únicos y memorables que representan la esencia de su marca y funcionan en todos los contextos.',
    'design.logodesign.formats': 'Logo Principal|Versiones Simplificadas|Logo Monocromático|Favicon|Manual de Identidad Visual Básico|Archivos vectoriales (AI, SVG, EPS)',
    'design.logodesign.process': 'Investigación de marca y competidores|Presentación de 3 conceptos iniciales|Refinamiento del concepto elegido|Entrega del paquete completo',
    'design.tagslogan.title': 'Tag y Slogan',
    'design.tagslogan.description': 'Creación de taglines y slogans impactantes que resumen su posicionamiento y quedan en la mente del público.',
    'design.tagslogan.formats': 'Tagline Principal|Variaciones para Campañas|Versiones en múltiples idiomas|Guidelines de uso|Registro de marca (orientación)',
    'design.tagslogan.process': 'Inmersión en marca y valores|Brainstorming creativo|Prueba de variaciones|Selección y refinamiento final',
    'design.infographics.title': 'Infografías',
    'design.infographics.description': 'Infografías que transforman datos complejos en visualizaciones claras, atractivas y fáciles de compartir.',
    'design.infographics.formats': 'Infografía Vertical|Infografía Horizontal|Infografía Interactiva (web)|Versiones para Redes Sociales|PDF alta resolución',
    'design.infographics.process': 'Organización de datos e informaciones|Estructuración visual|Diseño e iconografía|Entrega en múltiples formatos',
    'design.illustrations.title': 'Ilustraciones Personalizadas',
    'design.illustrations.description': 'Ilustraciones originales a medida para su marca, sitio, materiales de marketing o productos.',
    'design.illustrations.formats': 'Ilustraciones Vectoriales|Ilustraciones Digitales|Character Design|Iconografía Personalizada|Assets para web/app',
    'design.illustrations.process': 'Briefing y referencias|Sketches y conceptos|Ilustración final|Entrega en formatos editables',
    'design.bookcover.title': 'Diseño de Tapa de Libro',
    'design.bookcover.description': 'Tapas de libros profesionales que capturan la esencia de la obra y se destacan en estantes físicas y digitales.',
    'design.bookcover.formats': 'Tapa frontal|Lomo|Contratapa|Solapas|E-book Cover|Mockups realistas',
    'design.bookcover.process': 'Lectura de sinopsis y briefing|Creación de conceptos visuales|Revisiones con autor/editorial|Entrega con especificaciones gráficas',
    'design.aidesigns.title': 'Diseños con Inteligencia Artificial',
    'design.aidesigns.description': 'Exploramos el potencial de la IA generativa para crear diseños únicos, variaciones rápidas y conceptos innovadores.',
    'design.aidesigns.formats': 'Imágenes generadas por IA|Variaciones de conceptos|Background removal|Upscaling de imágenes|Ediciones asistidas por IA',
    'design.aidesigns.process': 'Prompting y dirección creativa|Generación de opciones|Refinamiento y edición manual|Entrega de assets finales',
    'design.flyers.title': 'Flyers',
    'design.flyers.description': 'Flyers impresos y digitales que comunican su mensaje de forma directa, atractiva y eficaz.',
    'design.flyers.formats': 'Flyer A5|Flyer A4|Panfleto|Versión Digital (redes sociales)|PDF para impresión (CMYK)',
    'design.flyers.process': 'Definición de mensaje y público|Creación del layout|Revisiones y ajustes|Entrega lista para impresión',
    'design.catalogue.title': 'Catálogos',
    'design.catalogue.description': 'Catálogos de productos y servicios con diseño profesional, organización clara y foco en conversión.',
    'design.catalogue.formats': 'Catálogo Impreso|Catálogo Digital (PDF interactivo)|E-catalog (flipbook)|Versión mobile-friendly|Templates editables',
    'design.catalogue.process': 'Estructuración de contenido|Diseño de grid y layout|Diagramación de productos|Entrega en múltiples formatos',
    'design.printinglabel.title': 'Impresión de Etiquetas',
    'design.printinglabel.description': 'Diseño de etiquetas personalizadas para productos, embalajes e identificación con acabado profesional.',
    'design.printinglabel.formats': 'Etiquetas Adhesivas|Etiquetas para Productos|Tags de Precio|Etiquetas Personalizadas|Especificaciones para gráfica',
    'design.printinglabel.process': 'Definición de formato y material|Creación del diseño|Prueba de color|Archivo finalizado para impresión',
    'design.printinggifting.title': 'Regalos Personalizados',
    'design.printinggifting.description': 'Diseño para regalos corporativos que fortalecen su marca y crean conexión con clientes y socios.',
    'design.printinggifting.formats': 'Bolígrafos|Bloques de Notas|Ecobags|Llaveros|Adhesivos|Mockups realistas',
    'design.printinggifting.process': 'Selección de regalos|Adaptación de identidad visual|Creación de mockups|Arte final para producción',
    'design.tshirts.title': 'Camisetas Personalizadas',
    'design.tshirts.description': 'Diseño de estampas creativas para camisetas de eventos, uniformes, merchandising o colecciones de marca.',
    'design.tshirts.formats': 'Estampa Frontal|Estampa Trasera|Estampa de Manga|Mockups 3D|Archivos para serigrafía/DTG',
    'design.tshirts.process': 'Concepto y tema de estampa|Creación del diseño|Adaptación para diferentes colores de camiseta|Entrega con especificaciones técnicas',
    'design.coffeemugs.title': 'Tazas Personalizadas',
    'design.coffeemugs.description': 'Diseño creativo para tazas personalizadas que transforman el item del día a día en pieza de branding.',
    'design.coffeemugs.formats': 'Diseño 360°|Diseño de Cara Única|Diseño de Asa|Mockups Realistas|Archivo para sublimación',
    'design.coffeemugs.process': 'Briefing y concepto creativo|Creación adaptada a superficie|Visualización en mockup|Arte final para producción',
    'design.sipperbottles.title': 'Botellas Personalizadas',
    'design.sipperbottles.description': 'Diseño para squeeze y botellas personalizadas que promueven su marca con estilo y utilidad.',
    'design.sipperbottles.formats': 'Layout Cilíndrico|Adhesivo de Vinilo|Impresión Directa|Mockups 3D|Especificaciones técnicas',
    'design.sipperbottles.process': 'Elección del tipo de botella|Creación del diseño adaptado|Prueba de color|Archivo finalizado para aplicación',
    'design.packaging.title': 'Diseño de Embalajes',
    'design.packaging.description': 'Embalajes que protegen el producto y comunican valores de marca, creando experiencia memorable de unboxing.',
    'design.packaging.formats': 'Caja de Cartón|Bolsa|Sobre Personalizado|Label de Producto|Troquel (dieline)',
    'design.packaging.process': 'Definición de formato y material|Creación del diseño estructural|Prototipado virtual|Arte final con especificaciones técnicas',
    'design.oldbanners.title': 'Pancartas y Banners Impresos',
    'design.oldbanners.description': 'Diseño de pancartas y banners para puntos de venta, eventos y señalización externa con alta visibilidad.',
    'design.oldbanners.formats': 'Pancarta Horizontal|Banner Vertical (X-banner, L-banner)|Backdrop para Eventos|Tótem|Archivo en alta resolución',
    'design.oldbanners.process': 'Definición de dimensiones|Creación de layout impactante|Ajustes de legibilidad|Entrega lista para impresión',
    'design.whiskyglasses.title': 'Vasos Personalizados',
    'design.whiskyglasses.description': 'Diseño sofisticado para vasos y copas personalizadas, ideal para regalos corporativos premium.',
    'design.whiskyglasses.formats': 'Grabado Láser|Serigrafía|Adhesivo Vinílico|Mockups Realistas|Especificaciones de aplicación',
    'design.whiskyglasses.process': 'Concepto y estilo visual|Adaptación para superficie curva|Visualización en mockup|Arte final para producción',
    
    // Blog - Public
    'blog.title': 'Blog Parla Digital',
    'blog.subtitle': 'Insights de marketing digital para hacer crecer su negocio',
    'blog.search': 'Buscar posts...',
    'blog.filter': 'Filtrar por categoría',
    'blog.all': 'Todas las Categorías',
    'blog.readMore': 'Leer más',
    'blog.relatedPosts': 'Posts Relacionados',
    'blog.sharePost': 'Compartir este post',
    'blog.noResults': 'No se encontraron posts con estos filtros.',
    'blog.backToBlog': 'Volver al Blog',
    'blog.author': 'Por',
    'blog.publishedOn': 'Publicado en',
    'blog.readingTime': 'min de lectura',
    'blog.clearFilters': 'Limpiar filtros',
    
    // Blog Categories
    'blog.category.inbound': 'Inbound Marketing',
    'blog.category.outbound': 'Outbound Marketing',
    'blog.category.social': 'Redes Sociales',
    'blog.category.seo': 'SEO & Sitios',
    'blog.category.chatbot': 'Atención & Chatbot',
    'blog.category.design': 'Diseño & Branding',
    'blog.category.paid': 'Tráfico Pago',
    'blog.category.analytics': 'Analytics & Datos',
    
    // Admin - Authentication
    'admin.login': 'Login',
    'admin.email': 'E-mail',
    'admin.password': 'Contraseña',
    'admin.loginButton': 'Ingresar al CMS',
    'admin.logout': 'Salir',
    'admin.forgotPassword': 'Olvidé mi contraseña',
    'admin.invalidCredentials': 'E-mail o contraseña inválidos',
    'admin.loginError': 'Error al hacer login',
    
    // Admin - Dashboard
    'admin.dashboard': 'Panel Administrativo',
    'admin.welcome': 'Bienvenido al CMS',
    'admin.posts': 'Posts',
    'admin.totalPosts': 'Total de Posts',
    'admin.publishedPosts': 'Publicados',
    'admin.draftPosts': 'Borradores',
    'admin.recentPosts': 'Posts Recientes',
    'admin.viewAll': 'Ver todos',
    
    // Admin - Post Management
    'admin.newPost': 'Nuevo Post',
    'admin.editPost': 'Editar Post',
    'admin.deletePost': 'Eliminar Post',
    'admin.confirmDelete': '¿Está seguro de que desea eliminar este post?',
    'admin.deleteSuccess': 'Post eliminado con éxito',
    'admin.deleteError': 'Error al eliminar post',
    'admin.published': 'Publicado',
    'admin.draft': 'Borrador',
    'admin.publish': 'Publicar',
    'admin.unpublish': 'Despublicar',
    'admin.saveDraft': 'Guardar Borrador',
    'admin.cancel': 'Cancelar',
    'admin.save': 'Guardar',
    'admin.saving': 'Guardando...',
    'admin.saved': 'Guardado con éxito',
    'admin.saveError': 'Error al guardar',
    
    // Admin - Post Editor
    'admin.title': 'Título',
    'admin.slug': 'Slug (URL)',
    'admin.category': 'Categoría',
    'admin.excerpt': 'Resumen',
    'admin.content': 'Contenido',
    'admin.featuredImage': 'Imagen Destacada',
    'admin.imageUrl': 'URL de Imagen',
    'admin.uploadImage': 'Subir Imagen',
    'admin.author': 'Autor',
    'admin.language': 'Idioma',
    'admin.status': 'Estado',
    'admin.createdAt': 'Creado en',
    'admin.updatedAt': 'Actualizado en',
    'admin.publishedAt': 'Publicado en',
    'admin.preview': 'Vista previa',
    'admin.backToDashboard': 'Volver al Panel',
    'admin.selectCategory': 'Seleccione una categoría',
    'admin.selectLanguage': 'Seleccione un idioma',
    'admin.selectStatus': 'Seleccione el estado',
    'admin.required': 'Campo obligatorio',
    'admin.slugHelper': 'URL amigable (ej: mi-post-increible)',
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
