import { ArrowRight, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroBackground from '@/assets/hero-background.jpg';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center pt-20 sm:pt-24 pb-8 sm:pb-12 overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A227' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Gold Accent Lines - Hidden on mobile */}
      <div className="hidden sm:block absolute top-0 left-0 w-1 h-24 md:h-32 bg-gradient-gold" />
      <div className="hidden sm:block absolute bottom-0 right-0 w-1 h-24 md:h-32 bg-gradient-gold" />
      <div className="hidden sm:block absolute top-20 right-0 w-24 md:w-32 h-1 bg-gradient-gold" />
      <div className="hidden sm:block absolute bottom-20 left-0 w-24 md:w-32 h-1 bg-gradient-gold" />

      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto text-center px-2 sm:px-0">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-sm mb-6 sm:mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-xs sm:text-sm font-medium">
              Qualidade e confiança desde 2025
            </span>
          </div>

          {/* H1 - Company Name */}
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-primary-foreground mb-4 sm:mb-6 animate-slide-up drop-shadow-lg leading-tight">
            General{' '}
            <span className="text-gradient-gold block sm:inline">Materiais Elétricos</span>
          </h1>

          {/* H2 - Description */}
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-primary-foreground/80 mb-6 sm:mb-8 max-w-2xl mx-auto animate-slide-up font-light drop-shadow-md px-2" style={{ animationDelay: '0.1s' }}>
            Sua parceira completa em materiais elétricos e de construção com qualidade, variedade e os melhores preços da região
          </h2>

          {/* Slogan */}
          <p className="text-accent font-semibold text-base sm:text-lg mb-8 sm:mb-10 animate-fade-in italic drop-shadow-md" style={{ animationDelay: '0.2s' }}>
            "Materiais de qualidade, energia para crescer"
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-slide-up px-4 sm:px-0" style={{ animationDelay: '0.3s' }}>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 shadow-gold w-full sm:w-auto"
            >
              <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer">
                Solicitar orçamento
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground/20 border border-primary-foreground/40 text-primary-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent font-semibold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 backdrop-blur-sm w-full sm:w-auto"
            >
              <Link to="/vitrine">
                <Store className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                Ver vitrine
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 xl:gap-12 mt-10 sm:mt-14 lg:mt-20 pt-8 sm:pt-12 lg:pt-16 border-t border-primary-foreground/10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {[
              { value: '10+', label: 'Categorias' },
              { value: '500+', label: 'Produtos' },
              { value: '100%', label: 'Qualidade' },
              { value: '5★', label: 'Avaliação' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-accent mb-1 sm:mb-2 drop-shadow-md">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/70 text-xs sm:text-sm uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
