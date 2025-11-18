import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Globe, Package } from 'lucide-react';
import { fadeIn, staggerContainer } from '@/lib/animations';
import creativeDesignImage from '@/assets/creative-design.jpg';

export default function DesignCriativo() {
  const { t } = useLanguage();

  const categories = [
    {
      icon: Globe,
      titleKey: 'design.category.digital.title',
      descriptionKey: 'design.category.digital.description',
      services: [
        { name: t('design.service.website_banners'), path: '/design/website-banners' },
        { name: t('design.service.thumbnail_designs'), path: '/design/thumbnail-designs' },
        { name: t('design.service.social_media_posts'), path: '/design/social-media-posts' },
        { name: t('design.service.social_media_reels'), path: '/design/social-media-reels' },
        { name: t('design.service.social_media_ads'), path: '/design/social-media-ads' },
        { name: t('design.service.facebook_ads'), path: '/design/facebook-ads' },
        { name: t('design.service.carousel'), path: '/design/carousel' },
        { name: t('design.service.video_editing'), path: '/design/video-editing' },
        { name: t('design.service.reel_editing'), path: '/design/reel-editing' },
        { name: t('design.service.motion_graphics'), path: '/design/motion-graphics' },
      ],
    },
    {
      icon: Palette,
      titleKey: 'design.category.branding.title',
      descriptionKey: 'design.category.branding.description',
      services: [
        { name: t('design.service.logo_design'), path: '/design/logo-design' },
        { name: t('design.service.tag_slogan'), path: '/design/tag-slogan' },
        { name: t('design.service.infographics'), path: '/design/infographics' },
        { name: t('design.service.illustrations'), path: '/design/illustrations' },
        { name: t('design.service.book_cover'), path: '/design/book-cover-design' },
        { name: t('design.service.ai_designs'), path: '/design/ai-designs' },
      ],
    },
    {
      icon: Package,
      titleKey: 'design.category.print.title',
      descriptionKey: 'design.category.print.description',
      services: [
        { name: t('design.service.flyers'), path: '/design/flyers' },
        { name: t('design.service.catalogue'), path: '/design/catalogue' },
        { name: t('design.service.printing_label'), path: '/design/printing-label-work' },
        { name: t('design.service.printing_gifting'), path: '/design/printing-gifting-work' },
        { name: t('design.service.customized_tshirts'), path: '/design/customized-tshirts' },
        { name: t('design.service.coffee_mugs'), path: '/design/coffee-mugs' },
        { name: t('design.service.sipper_bottles'), path: '/design/sipper-bottles' },
        { name: t('design.service.packaging_designs'), path: '/design/packaging-designs' },
        { name: t('design.service.old_banners'), path: '/design/old-banners' },
        { name: t('design.service.whisky_glasses'), path: '/design/whisky-glasses' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-background"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <motion.h1 variants={fadeIn} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
                {t('services.design')}
              </motion.h1>
              <motion.p variants={fadeIn} className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8">
                {t('design.hero.subtitle')}
              </motion.p>
              <motion.div variants={fadeIn}>
                <Button asChild size="lg">
                  <Link to="/contato">
                    {t('common.request_quote')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
            </div>
            <motion.div variants={fadeIn} className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={creativeDesignImage}
                  alt="Design Criativo"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Categories */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="space-y-16"
          >
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div key={index} variants={fadeIn}>
                  <Card className="overflow-hidden">
                    <CardHeader className="bg-muted/50">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary rounded-lg">
                          <Icon className="h-8 w-8 text-primary-foreground" />
                        </div>
                        <div>
                          <CardTitle className="text-xl md:text-2xl">{t(category.titleKey)}</CardTitle>
                          <CardDescription className="text-base mt-1">
                            {t(category.descriptionKey)}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {category.services.map((service, sIndex) => (
                          <Link
                            key={sIndex}
                            to={service.path}
                            className="group p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium group-hover:text-primary transition-colors">
                                {service.name}
                              </span>
                              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
