import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import logo from '@/assets/logo-parladigital.png';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src={logo} 
              alt="Parla Digital" 
              className="h-8 md:h-10 lg:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/sobre" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.about')}
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-sm font-medium hover:text-primary transition-colors">
                {t('nav.services')} <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <Link to="/servicos/inbound-marketing">{t('services.inbound')}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/servicos/outbound-marketing">{t('services.outbound')}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/servicos/trafego-pago">{t('services.paidtraffic')}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/servicos/ura-chatbot">{t('services.ura')}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/servicos/sites-seo">{t('services.sites')}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/servicos/frontends-iot">{t('services.frontends')}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/servicos/design-criativo">{t('services.design')}</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/blog" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.blog')}
            </Link>
            <Link to="/contato" className="text-sm font-medium hover:text-primary transition-colors">
              {t('nav.contact')}
            </Link>
          </nav>

          {/* Language Selector & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Globe className="h-4 w-4 mr-2" />
                  {language.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('pt')}>
                  Português
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('en')}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('es')}>
                  Español
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button asChild>
              <Link to="/contato">{t('common.contact')}</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              to="/"
              className="block text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/sobre"
              className="block text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.about')}
            </Link>
            <div className="space-y-2 pl-4">
              <p className="text-sm font-medium">{t('nav.services')}</p>
              <Link to="/servicos/inbound-marketing" className="block text-sm hover:text-primary" onClick={() => setIsOpen(false)}>
                {t('services.inbound')}
              </Link>
              <Link to="/servicos/outbound-marketing" className="block text-sm hover:text-primary" onClick={() => setIsOpen(false)}>
                {t('services.outbound')}
              </Link>
              <Link to="/servicos/ura-chatbot" className="block text-sm hover:text-primary" onClick={() => setIsOpen(false)}>
                {t('services.ura')}
              </Link>
              <Link to="/servicos/sites-seo" className="block text-sm hover:text-primary" onClick={() => setIsOpen(false)}>
                {t('services.sites')}
              </Link>
              <Link to="/servicos/frontends-iot" className="block text-sm hover:text-primary" onClick={() => setIsOpen(false)}>
                {t('services.frontends')}
              </Link>
              <Link to="/servicos/design-criativo" className="block text-sm hover:text-primary" onClick={() => setIsOpen(false)}>
                {t('services.design')}
              </Link>
            </div>
            <Link
              to="/blog"
              className="block text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.blog')}
            </Link>
            <Link
              to="/contato"
              className="block text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.contact')}
            </Link>
            <div className="pt-4 flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setLanguage('pt')}>PT</Button>
              <Button variant="outline" size="sm" onClick={() => setLanguage('en')}>EN</Button>
              <Button variant="outline" size="sm" onClick={() => setLanguage('es')}>ES</Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
