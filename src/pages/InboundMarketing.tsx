import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Target, FileText, Share2, ArrowRight } from 'lucide-react';
import inboundImage from '@/assets/inbound-marketing.jpg';

export default function InboundMarketing() {
  return (
    <div className="min-h-screen">
      <section className="relative py-12 sm:py-16 md:py-20 bg-gradient-orange overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${inboundImage})` }}
        />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Inbound Marketing – Atraia, envolva e converta o seu público
            </h1>
            <p className="text-base sm:text-lg md:text-xl">
              Transforme sua presença digital em uma máquina de gerar oportunidades, com conteúdo 
              relevante, SEO e redes sociais bem trabalhadas.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 md:mb-6">O que é Inbound Marketing</h2>
            <p className="text-base sm:text-lg mb-6 md:mb-8 leading-relaxed">
              Inbound Marketing é a estratégia que faz o cliente chegar até você. Em vez de interromper, 
              você atrai por meio de conteúdo útil, otimização para mecanismos de busca (SEO) e relacionamento 
              nas redes sociais. Na Parla Digital, estruturamos esse fluxo para sua empresa ser encontrada, 
              lembrada e escolhida.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
              <Card>
                <CardContent className="p-6">
                  <Target className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-bold mb-2">Criação de conteúdo relevante</h3>
                  <p className="text-muted-foreground">Para o seu público e objetivos de negócio</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <FileText className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-bold mb-2">SEO otimizado</h3>
                  <p className="text-muted-foreground">Melhore o posicionamento nos buscadores</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <Share2 className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-bold mb-2">Gestão de redes sociais</h3>
                  <p className="text-muted-foreground">Instagram, Facebook, LinkedIn, X</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <ArrowRight className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-bold mb-2">Landing pages focadas</h3>
                  <p className="text-muted-foreground">Em conversão e análise de resultados</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-12 text-center">Como ajudamos</h2>
            
            <div className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4">Landing Pages Otimizadas</h3>
                <ul className="space-y-2 list-disc list-inside text-sm sm:text-base text-muted-foreground">
                  <li>Páginas criadas para uma ação específica (cadastro, orçamento, contato etc.)</li>
                  <li>Mensagem clara e chamada para ação direta</li>
                  <li>Otimização para conversão e análise de resultados</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Posts em Mídias Sociais</h3>
                <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                  <li>Planejamento de calendário de conteúdo</li>
                  <li>Criação de artes e textos alinhados à sua marca</li>
                  <li>Publicações consistentes em Instagram, Facebook, LinkedIn e X</li>
                  <li>Uso de boas práticas de SEO e engajamento</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 md:mb-4">Conteúdo para Blog</h3>
                <ul className="space-y-2 list-disc list-inside text-sm sm:text-base text-muted-foreground">
                  <li>Artigos que educam e posicionam sua empresa como autoridade</li>
                  <li>Conteúdo pensado para ranquear e gerar tráfego orgânico</li>
                  <li>Integração com redes sociais e e-mail marketing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para começar?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Fale com a Parla Digital e comece a atrair mais clientes com Inbound Marketing.
          </p>
          <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
            <Link to="/contato">
              Falar com a Parla Digital
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
