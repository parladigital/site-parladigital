import { Link } from 'react-router-dom';
import { Facebook, Linkedin, Youtube, Instagram, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logo from '@/assets/logo-parladigital-footer.png';

export const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div>
            <div className="mb-4">
              <img 
                src={logo} 
                alt="Parla Digital" 
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm text-background/80 mb-4">
              Agência de marketing digital focada em resultados reais para o seu negócio.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://wa.me/17045897933" className="hover:text-primary transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">{t('nav.services')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/servicos/inbound-marketing" className="hover:text-primary transition-colors">
                  {t('services.inbound')}
                </Link>
              </li>
              <li>
                <Link to="/servicos/outbound-marketing" className="hover:text-primary transition-colors">
                  {t('services.outbound')}
                </Link>
              </li>
              <li>
                <Link to="/servicos/trafego-pago" className="hover:text-primary transition-colors">
                  {t('services.paidtraffic')}
                </Link>
              </li>
              <li>
                <Link to="/servicos/ura-chatbot" className="hover:text-primary transition-colors">
                  {t('services.ura')}
                </Link>
              </li>
              <li>
                <Link to="/servicos/sites-seo" className="hover:text-primary transition-colors">
                  {t('services.sites')}
                </Link>
              </li>
              <li>
                <Link to="/servicos/frontends-iot" className="hover:text-primary transition-colors">
                  {t('services.frontends')}
                </Link>
              </li>
              <li>
                <Link to="/servicos/design-criativo" className="hover:text-primary transition-colors">
                  {t('services.design')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-bold mb-4">Menu</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="hover:text-primary transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary transition-colors">
                  {t('nav.blog')}
                </Link>
              </li>
              <li>
                <Link to="/contato" className="hover:text-primary transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">Contato</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:comercial@parlacom.net" className="hover:text-primary transition-colors">
                  comercial@parlacom.net
                </a>
              </li>
              <li>
                <a href="tel:+17045897933" className="hover:text-primary transition-colors">
                  +1 (704) 589-7933
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/17045897933" 
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/60">
          <p>&copy; {new Date().getFullYear()} Parla Digital. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
