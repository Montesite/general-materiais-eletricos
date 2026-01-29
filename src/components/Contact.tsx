import { Mail, Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  return (
    <section id="contato" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
            Contato
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Fale <span className="text-gradient-gold">conosco</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Estamos prontos para atender você e tirar todas as suas dúvidas sobre nossos produtos e serviços.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Email */}
              <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">E-mail</h3>
                <a
                  href="mailto:generaleletricaeconstrucao@gmail.com"
                  className="text-muted-foreground text-sm hover:text-accent transition-colors break-all"
                >
                  generaleletricaeconstrucao@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Telefone</h3>
                <p className="text-muted-foreground text-sm">
                  Entre em contato via WhatsApp
                </p>
              </div>

              {/* Address */}
              <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Endereço</h3>
                <p className="text-muted-foreground text-sm">
                  São Carlos, 26<br />
                  Lagoa de Jacaraípe
                </p>
              </div>

              {/* Hours */}
              <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Horário</h3>
                <p className="text-muted-foreground text-sm">
                  Seg a Sex: 08h às 18h<br />
                  Sábado: 08h às 12h
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-primary rounded-2xl p-8">
              <h3 className="font-semibold text-primary-foreground mb-4">Siga-nos nas redes sociais</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/silvacassianog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors group"
                  aria-label="Instagram pessoal"
                >
                  <Instagram className="w-5 h-5 text-primary-foreground group-hover:text-accent-foreground" />
                </a>
                <a
                  href="https://www.instagram.com/generaleletricaeconstrucoes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-primary-foreground/10 rounded-xl flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors group"
                  aria-label="Instagram da empresa"
                >
                  <Instagram className="w-5 h-5 text-primary-foreground group-hover:text-accent-foreground" />
                </a>
              </div>
              <p className="text-primary-foreground/60 text-sm mt-4">
                Acompanhe novidades, promoções e dicas no nosso Instagram!
              </p>
            </div>
          </div>

          {/* CTA Card */}
          <div className="bg-gradient-hero rounded-2xl p-8 lg:p-12 relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-gold rounded-2xl flex items-center justify-center mb-6 shadow-gold">
                <Phone className="w-8 h-8 text-primary" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4">
                Precisa de ajuda com seu projeto?
              </h3>
              <p className="text-primary-foreground/70 mb-8 text-lg">
                Nossa equipe está pronta para te atender e ajudar a encontrar os melhores materiais para sua obra ou projeto elétrico.
              </p>

              <div className="space-y-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg py-6 shadow-gold"
                >
                  <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer">
                    Falar pelo WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-accent font-semibold text-lg py-6"
                >
                  <a href="mailto:generaleletricaeconstrucao@gmail.com">
                    Enviar e-mail
                  </a>
                </Button>
              </div>

              <p className="text-primary-foreground/50 text-sm mt-6 text-center">
                Respondemos em até 24 horas úteis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
