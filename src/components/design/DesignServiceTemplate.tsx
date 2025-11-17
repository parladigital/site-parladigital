import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { fadeIn, staggerContainer } from '@/lib/animations';

interface DesignServiceTemplateProps {
  titleKey: string;
  descriptionKey: string;
  formatsKey: string;
  processKey: string;
  imagePath?: string;
  category: string;
}

export const DesignServiceTemplate = ({
  titleKey,
  descriptionKey,
  formatsKey,
  processKey,
  imagePath,
  category
}: DesignServiceTemplateProps) => {
  const { t } = useLanguage();

  const formats = t(formatsKey).split('|').filter(Boolean);
  const processSteps = t(processKey).split('|').filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-background"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div variants={fadeIn} className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                <span className="text-sm font-semibold text-primary">{category}</span>
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                {t(titleKey)}
              </motion.h1>
              <motion.p variants={fadeIn} className="text-lg text-muted-foreground mb-8">
                {t(descriptionKey)}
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
            {imagePath && (
              <motion.div variants={fadeIn} className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={imagePath}
                    alt={t(titleKey)}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.section>

      {/* Formats Section */}
      {formats.length > 0 && (
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeIn} className="text-3xl font-bold mb-8 text-center">
                {t('design.formats.title')}
              </motion.h2>
              <motion.div variants={staggerContainer} className="grid sm:grid-cols-2 gap-4">
                {formats.map((format, index) => (
                  <motion.div
                    key={index}
                    variants={fadeIn}
                    className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{format}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Process Section */}
      {processSteps.length > 0 && (
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeIn} className="text-3xl font-bold mb-12 text-center">
                {t('design.process.title')}
              </motion.h2>
              <motion.div variants={staggerContainer} className="space-y-6">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    variants={fadeIn}
                    className="flex gap-4 items-start"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-foreground text-lg">{step}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="container mx-auto max-w-4xl text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('design.cta.title')}
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            {t('design.cta.subtitle')}
          </p>
          <Button asChild size="lg">
            <Link to="/contato">
              {t('common.request_quote')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
  );
};
