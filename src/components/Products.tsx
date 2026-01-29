import { Wrench, Cable, Layers, Droplets, Building2, Lightbulb, Plug, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

const products = [
  {
    icon: Wrench,
    title: 'Ferramentas',
    description: 'Ferramentas manuais e elétricas das melhores marcas para profissionais e amadores.',
    items: ['Chaves', 'Alicates', 'Furadeiras', 'Serras'],
  },
  {
    icon: Cable,
    title: 'Cabos elétricos',
    description: 'Cabos e fios elétricos de alta qualidade para instalações residenciais e industriais.',
    items: ['Fios flexíveis', 'Cabos rígidos', 'Cabos PP', 'Cabos blindados'],
  },
  {
    icon: Layers,
    title: 'Argamassas e massas',
    description: 'Argamassas, massas e rejuntes para acabamento perfeito em suas obras.',
    items: ['Argamassa colante', 'Massa corrida', 'Rejuntes', 'Gesso'],
  },
  {
    icon: Building2,
    title: 'Material para construção',
    description: 'Materiais essenciais para sua obra, do início ao acabamento.',
    items: ['Cimento', 'Tijolos', 'Telhas', 'Pisos'],
  },
  {
    icon: Droplets,
    title: 'Hidráulica',
    description: 'Tubos, conexões e acessórios hidráulicos para instalações residenciais e comerciais.',
    items: ['Tubos PVC', 'Conexões', 'Registros', 'Válvulas'],
  },
  {
    icon: Lightbulb,
    title: 'Iluminação',
    description: 'Lâmpadas, luminárias e acessórios para iluminar qualquer ambiente.',
    items: ['Lâmpadas LED', 'Luminárias', 'Spots', 'Fitas LED'],
  },
  {
    icon: Plug,
    title: 'Elétrica',
    description: 'Interruptores, tomadas, disjuntores e tudo para sua instalação elétrica.',
    items: ['Interruptores', 'Tomadas', 'Disjuntores', 'Quadros'],
  },
  {
    icon: Package,
    title: 'Utilidades',
    description: 'Produtos diversos para reparos, manutenção e uso geral.',
    items: ['Fitas', 'Adesivos', 'EPIs', 'Acessórios'],
  },
];

const Products = () => {
  return (
    <section id="produtos" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
            Nossos produtos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Tudo o que você <span className="text-gradient-gold">precisa</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Oferecemos uma linha completa de produtos para materiais elétricos, hidráulicos e de construção com qualidade garantida.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/50 hover:shadow-elevated transition-all duration-300 hover-lift"
            >
              <div className="w-14 h-14 bg-gradient-gold rounded-xl flex items-center justify-center mb-5 group-hover:shadow-gold transition-shadow">
                <product.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{product.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {product.description}
              </p>
              <ul className="space-y-2">
                {product.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center p-8 rounded-2xl bg-primary">
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-primary-foreground mb-1">
                Não encontrou o que procura?
              </h3>
              <p className="text-primary-foreground/70 text-sm">
                Entre em contato e solicite um orçamento personalizado.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-gold whitespace-nowrap"
            >
              <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* Markets */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-foreground text-center mb-10">
            Mercados de <span className="text-gradient-gold">atuação</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Construção civil', desc: 'Residencial, comercial e industrial' },
              { title: 'Infraestrutura', desc: 'Rodovias, aeroportos e energia' },
              { title: 'Indústria', desc: 'Automotiva, alimentícia e farmacêutica' },
              { title: 'Comércio', desc: 'Lojas, distribuidores e revendedores' },
            ].map((market, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-card border border-border"
              >
                <h4 className="font-semibold text-foreground mb-1">{market.title}</h4>
                <p className="text-muted-foreground text-sm">{market.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
