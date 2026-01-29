import { Target, Eye, Heart, Award, Users, Clock } from 'lucide-react';
import aboutStoreImage from '@/assets/about-store.jpg';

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
    <section id="sobre" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
            Quem somos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Conheça a <span className="text-gradient-gold">General</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Fornecemos soluções completas em materiais elétricos e de construção, sempre com foco em qualidade, segurança e sustentabilidade.
          </p>
        </div>

        {/* History */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden relative shadow-elevated">
              <img 
                src={aboutStoreImage} 
                alt="Interior da loja General Materiais Elétricos com prateleiras organizadas de cabos e materiais elétricos" 
                className="w-full h-full object-cover"
              />
              {/* Overlay with badge */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary-foreground">Nossa loja</h3>
                    <p className="text-primary-foreground/70 text-sm">Variedade e organização</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-accent/50" />
              <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-accent/50" />
            </div>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
              Uma trajetória de <span className="text-accent">crescimento</span>
            </h3>
            <div className="space-y-4 text-muted-foreground">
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
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-primary rounded-2xl p-8 lg:p-10">
            <div className="w-14 h-14 bg-gradient-gold rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-primary-foreground mb-4">Nossa missão</h3>
            <p className="text-primary-foreground/70 leading-relaxed">
              Fornecer soluções inovadoras e de alta qualidade em materiais elétricos e construções, superando as expectativas dos nossos clientes, com foco em segurança, eficiência e sustentabilidade.
            </p>
          </div>

          <div className="bg-secondary rounded-2xl p-8 lg:p-10 border border-border">
            <div className="w-14 h-14 bg-gradient-gold rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Nossa visão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser a empresa líder no mercado de materiais elétricos e construções, reconhecida pela excelência em qualidade, inovação e atendimento ao cliente.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-12">
            Nossos <span className="text-gradient-gold">valores</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-card transition-all duration-300 hover-lift"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <value.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
