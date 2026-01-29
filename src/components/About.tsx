import { Target, Eye, Heart, Award, Users, Clock } from 'lucide-react';
import aboutStoreImage from '@/assets/about-store.jpg';
import bgAbout from '@/assets/bg-about.jpg';

const values = [
  {
    icon: Award,
    title: 'Excelência',
    description: 'Comprometimento com a qualidade e a excelência em todos os nossos produtos e serviços.',
  },
  {
    icon: Target,
    title: 'Inovação',
    description: 'Busca constante por novas tecnologias e soluções para atender as necessidades dos nossos clientes.',
  },
  {
    icon: Users,
    title: 'Respeito',
    description: 'Respeito aos nossos clientes, colaboradores, parceiros e ao meio ambiente.',
  },
  {
    icon: Eye,
    title: 'Transparência',
    description: 'Comunicação clara e honesta em todas as nossas relações.',
  },
  {
    icon: Heart,
    title: 'Compromisso',
    description: 'Comprometimento com a satisfação dos nossos clientes e o sucesso dos nossos parceiros.',
  },
  {
    icon: Clock,
    title: 'Agilidade',
    description: 'Atendimento rápido e eficiente para que você não perca tempo.',
  },
];

const About = () => {
  return (
    <section id="sobre" className="py-12 sm:py-16 md:py-20 lg:py-28 xl:py-32 2xl:py-40 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgAbout})` }}
      >
        <div className="absolute inset-0 bg-background/85" />
      </div>
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12 lg:mb-16 xl:mb-20">
          <span className="text-accent font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 block">
            Quem somos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 sm:mb-6">
            Conheça a <span className="text-gradient-gold">General</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg lg:text-xl px-2">
            Fornecemos soluções completas em materiais elétricos e de construção, sempre com foco em qualidade, segurança e sustentabilidade.
          </p>
        </div>

        {/* History */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 2xl:gap-20 items-center mb-12 sm:mb-16 lg:mb-20 xl:mb-28">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/3] lg:aspect-square xl:aspect-[4/3] rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden relative shadow-elevated">
              <img 
                src={aboutStoreImage} 
                alt="Interior da loja General Materiais Elétricos com prateleiras organizadas de cabos e materiais elétricos" 
                className="w-full h-full object-cover"
              />
              {/* Overlay with badge */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-primary-foreground">Nossa loja</h3>
                    <p className="text-primary-foreground/70 text-xs sm:text-sm">Variedade e organização</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements - hidden on mobile */}
              <div className="hidden sm:block absolute top-4 left-4 w-12 md:w-16 h-12 md:h-16 border-l-2 border-t-2 border-accent/50" />
              <div className="hidden sm:block absolute bottom-4 right-4 w-12 md:w-16 h-12 md:h-16 border-r-2 border-b-2 border-accent/50" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 sm:mb-6 lg:mb-8">
              Uma trajetória de <span className="text-accent">crescimento</span>
            </h3>
            <div className="space-y-3 sm:space-y-4 text-muted-foreground text-sm sm:text-base">
              <p>
                A General Materiais Elétricos e Construções Ltda foi fundada em 2025 com o objetivo de fornecer soluções inovadoras e de alta qualidade em materiais elétricos e construções para o mercado brasileiro.
              </p>
              <p>
                Com uma equipe experiente e comprometida, buscamos constantemente inovar e melhorar nossos produtos e serviços, visando atender as necessidades dos nossos clientes e contribuir para o desenvolvimento do país.
              </p>
              <p>
                Hoje, somos reconhecidos por nossa excelência em qualidade, inovação e atendimento ao cliente, e continuamos a trabalhar para ser a melhor opção em materiais elétricos e construções.
              </p>
            </div>
          </div>
        </div>

        {/* Mission, Vision */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 xl:gap-10 mb-12 sm:mb-16 lg:mb-20 xl:mb-28">
          <div className="bg-primary rounded-xl sm:rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 xl:p-12">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-gold rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6">
              <Target className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-primary-foreground mb-3 sm:mb-4">Nossa missão</h3>
            <p className="text-primary-foreground/70 leading-relaxed text-sm sm:text-base">
              Fornecer soluções inovadoras e de alta qualidade em materiais elétricos e construções, superando as expectativas dos nossos clientes, com foco em segurança, eficiência e sustentabilidade.
            </p>
          </div>

          <div className="bg-secondary rounded-xl sm:rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 xl:p-12 border border-border">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-gold rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6">
              <Eye className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">Nossa visão</h3>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              Ser a empresa líder no mercado de materiais elétricos e construções, reconhecida pela excelência em qualidade, inovação e atendimento ao cliente.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center mb-8 sm:mb-10 lg:mb-12 xl:mb-16">
            Nossos <span className="text-gradient-gold">valores</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 xl:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group p-5 sm:p-6 rounded-lg sm:rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-card transition-all duration-300 hover-lift"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-accent/20 transition-colors">
                  <value.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h4 className="text-base sm:text-lg font-semibold text-foreground mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
