import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Target, Eye, Heart } from 'lucide-react';

export default function Sobre() {
  return (
    <div className="min-h-screen">
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-orange">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Sobre a Parla Digital</h1>
            <p className="text-base sm:text-lg md:text-xl">
              Simplificamos o marketing digital para transformar objetivos em resultados
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
            <p className="text-base md:text-lg leading-relaxed">
              Na Parla Digital, nosso compromisso é simplificar o marketing digital para o seu negócio. 
              Somos uma agência focada em transformar objetivos em resultados, com estratégias claras, 
              comunicação direta e implementação ágil.
            </p>
            
            <p className="text-base md:text-lg leading-relaxed">
              Acreditamos que marketing digital não precisa ser complexo para funcionar. Nosso papel é 
              aproximar a sua marca das pessoas certas, usando conteúdo relevante, presença consistente 
              e campanhas bem estruturadas.
            </p>
            
            <p className="text-base md:text-lg leading-relaxed">
              Combinamos experiência em marketing, vendas e tecnologia para criar soluções que conversam 
              com a realidade da sua empresa – independentemente do porte ou segmento. Mais do que serviços, 
              oferecemos parceria.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">Nossa Missão</h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Ser o parceiro de marketing que ajuda empresas a construírem presença digital sólida, 
                aumentarem suas vendas e se relacionarem melhor com seus clientes.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary mb-6">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">Nossa Visão</h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Ser referência em estratégias de marketing digital acessíveis, práticas e orientadas a resultado.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary mb-6">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">Nossos Valores</h3>
              <ul className="text-sm md:text-base text-muted-foreground space-y-2">
                <li>Transparência</li>
                <li>Compromisso com resultado</li>
                <li>Relacionamento de longo prazo</li>
                <li>Criatividade com responsabilidade</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
            Vamos trabalhar juntos?
          </h2>
          <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
            <Link to="/contato">Fale com a Parla Digital</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
