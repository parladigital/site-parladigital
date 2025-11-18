import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function Contato() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
  };

  return (
    <div className="min-h-screen">
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-orange">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Fale com a Parla Digital</h1>
            <p className="text-base sm:text-lg md:text-xl">
              Conte para nós sobre o seu negócio e o que você gostaria de melhorar em marketing digital. 
              Vamos analisar seu cenário e propor um caminho claro para avançar.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="nome">Nome *</Label>
                        <Input id="nome" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="empresa">Empresa</Label>
                        <Input id="empresa" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">E-mail *</Label>
                        <Input id="email" type="email" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telefone">Telefone / WhatsApp</Label>
                        <Input id="telefone" type="tel" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="segmento">Segmento da empresa</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o segmento" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tecnologia">Tecnologia</SelectItem>
                          <SelectItem value="servicos">Serviços</SelectItem>
                          <SelectItem value="varejo">Varejo</SelectItem>
                          <SelectItem value="industria">Indústria</SelectItem>
                          <SelectItem value="educacao">Educação</SelectItem>
                          <SelectItem value="saude">Saúde</SelectItem>
                          <SelectItem value="outros">Outros</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Serviços de interesse</Label>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <Checkbox id="inbound" />
                          <label htmlFor="inbound" className="text-sm cursor-pointer leading-tight">
                            Inbound Marketing
                          </label>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Checkbox id="outbound" />
                          <label htmlFor="outbound" className="text-sm cursor-pointer leading-tight">
                            Outbound Marketing
                          </label>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Checkbox id="ura" />
                          <label htmlFor="ura" className="text-sm cursor-pointer leading-tight">
                            URA & Chatbot
                          </label>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Checkbox id="sites" />
                          <label htmlFor="sites" className="text-sm cursor-pointer leading-tight">
                            Sites & SEO
                          </label>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Checkbox id="frontends" />
                          <label htmlFor="frontends" className="text-sm cursor-pointer leading-tight">
                            Frontends
                          </label>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Checkbox id="design" />
                          <label htmlFor="design" className="text-sm cursor-pointer leading-tight">
                            Design Criativo
                          </label>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Checkbox id="outros" />
                          <label htmlFor="outros" className="text-sm cursor-pointer leading-tight">
                            Outros
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mensagem">Mensagem *</Label>
                      <Textarea id="mensagem" rows={5} required />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Enviar mensagem
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 md:space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Informações de Contato</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium">E-mail</p>
                        <a href="mailto:sales@parlacom.net" className="text-muted-foreground hover:text-primary">
                          sales@parlacom.net
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Phone className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium">Telefone</p>
                        <a href="tel:+17045897933" className="text-muted-foreground hover:text-primary">
                          +1 (704) 589-7933
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <MessageCircle className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium">WhatsApp</p>
                        <a href="https://wa.me/17045897933" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                          +1 (704) 589-7933
                        </a>
                      </div>
                    </div>
                  </div>

                  <Button asChild className="w-full mt-6">
                    <a href="https://wa.me/17045897933" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Falar no WhatsApp
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">Horário de Atendimento</h3>
                  <p className="text-white/90">
                    Segunda a Sexta<br />
                    9h às 18h (horário de Brasília)
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
