import { Mail, Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import bgContact from '@/assets/bg-contact.jpg';

const Contact = () => {
  return (
    <section id="contato" className="py-12 sm:py-16 md:py-20 lg:py-28 xl:py-32 2xl:py-40 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgContact})` }}
      >
        <div className="absolute inset-0 bg-background/85" />
      </div>
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12 lg:mb-16 xl:mb-20">
          <span className="text-accent font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 block">
            Contato
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 sm:mb-6">
            Fale <span className="text-gradient-gold">conosco</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg lg:text-xl px-2">
            Estamos prontos para atender você e tirar todas as suas dúvidas sobre nossos produtos e serviços.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 2xl:gap-20 items-start">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 xl:gap-8">
              {/* Email */}
              <div className="bg-card rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 xl:p-8 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-sm sm:text-base mb-1 sm:mb-2">E-mail</h3>
                <a
                  href="mailto:generaleletricaeconstrucao@gmail.com"
                  className="text-muted-foreground text-xs sm:text-sm hover:text-accent transition-colors break-all"
                >
                  generaleletricaeconstrucao@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div className="bg-card rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 xl:p-8 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-sm sm:text-base mb-1 sm:mb-2">Telefone</h3>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  Entre em contato via WhatsApp
                </p>
              </div>

              {/* Address */}
              <div className="bg-card rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 xl:p-8 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-sm sm:text-base mb-1 sm:mb-2">Endereço</h3>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  São Carlos, 26<br />
                  Lagoa de Jacaraípe
                </p>
              </div>

              {/* Hours */}
              <div className="bg-card rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 xl:p-8 border border-border hover:border-accent/50 transition-colors hover-lift">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-sm sm:text-base mb-1 sm:mb-2">Horário</h3>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  Seg a Sex: 08h às 18h<br />
                  Sábado: 08h às 12h
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-primary rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-8 xl:p-10">
              <h3 className="font-semibold text-primary-foreground text-sm sm:text-base mb-3 sm:mb-4">Siga-nos nas redes sociais</h3>
              <div className="flex gap-3 sm:gap-4">
                <a
                  href="https://www.instagram.com/generaleletricaeconstrucoes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-foreground/10 rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors group"
                  aria-label="Instagram da empresa"
                >
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground group-hover:text-accent-foreground" />
                </a>
              </div>
              <p className="text-primary-foreground/60 text-xs sm:text-sm mt-3 sm:mt-4">
                Acompanhe novidades, promoções e dicas no nosso Instagram!
              </p>
            </div>
          </div>

          {/* CTA Card */}
          <div className="bg-gradient-hero rounded-xl sm:rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 xl:p-16 relative overflow-hidden">
            {/* Decorative - hidden on mobile */}
            <div className="hidden sm:block absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="hidden sm:block absolute bottom-0 left-0 w-20 md:w-24 h-20 md:h-24 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="w-12 h-12 sm:w-14 md:w-16 sm:h-14 md:h-16 bg-gradient-gold rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-gold">
                <Phone className="w-6 h-6 sm:w-7 md:w-8 sm:h-7 md:h-8 text-primary" />
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground mb-3 sm:mb-4 lg:mb-6">
                Precisa de ajuda com seu projeto?
              </h3>
              <p className="text-primary-foreground/70 mb-6 sm:mb-8 text-sm sm:text-base lg:text-lg">
                Nossa equipe está pronta para te atender e ajudar a encontrar os melhores materiais para sua obra ou projeto elétrico.
              </p>

              <Button
                asChild
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base sm:text-lg py-5 sm:py-6 shadow-gold"
              >
                <a href="https://wa.me/5527981353169" target="_blank" rel="noopener noreferrer">
                  Falar pelo WhatsApp
                </a>
              </Button>

              <p className="text-primary-foreground/50 text-xs sm:text-sm mt-4 sm:mt-6 text-center">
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
