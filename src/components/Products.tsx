import { Wrench, Cable, Layers, Droplets, Building2, Lightbulb, Plug, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import productToolsImage from '@/assets/product-tools.jpg';
import productCablesImage from '@/assets/product-cables.jpg';
import productLightingImage from '@/assets/product-lighting.jpg';
import productConstructionImage from '@/assets/product-construction.jpg';

const products = [
  {
    icon: Wrench,
    title: 'Ferramentas',
    description: 'Ferramentas manuais e elétricas das melhores marcas para profissionais e amadores.',
    items: ['Chaves', 'Alicates', 'Furadeiras', 'Serras'],
    image: productToolsImage,
  },
  {
    icon: Cable,
    title: 'Cabos elétricos',
    description: 'Cabos e fios elétricos de alta qualidade para instalações residenciais e industriais.',
    items: ['Fios flexíveis', 'Cabos rígidos', 'Cabos PP', 'Cabos blindados'],
    image: productCablesImage,
  },
  {
    icon: Lightbulb,
    title: 'Iluminação',
    description: 'Lâmpadas, luminárias e acessórios para iluminar qualquer ambiente.',
    items: ['Lâmpadas LED', 'Luminárias', 'Spots', 'Fitas LED'],
    image: productLightingImage,
  },
  {
    icon: Building2,
    title: 'Material para construção',
    description: 'Materiais essenciais para sua obra, do início ao acabamento.',
    items: ['Cimento', 'Tijolos', 'Telhas', 'Pisos'],
    image: productConstructionImage,
  },
];

const otherProducts = [
  {
    icon: Layers,
    title: 'Argamassas e massas',
    description: 'Argamassas, massas e rejuntes para acabamento perfeito.',
  },
  {
    icon: Droplets,
    title: 'Hidráulica',
    description: 'Tubos, conexões e acessórios hidráulicos.',
  },
  {
    icon: Plug,
    title: 'Elétrica',
    description: 'Interruptores, tomadas, disjuntores e quadros.',
  },
  {
    icon: Package,
    title: 'Utilidades',
    description: 'Fitas, adesivos, EPIs e acessórios diversos.',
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

        {/* Featured Products with Images */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/50 hover:shadow-elevated transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={`Produtos de ${product.title.toLowerCase()} disponíveis na General Materiais Elétricos`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-gradient-gold rounded-xl flex items-center justify-center shadow-gold">
                    <product.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">{product.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                <ul className="grid grid-cols-2 gap-2">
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
            </div>
          ))}
        </div>

        {/* Other Products */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {otherProducts.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-5 border border-border hover:border-accent/50 hover:shadow-card transition-all duration-300 hover-lift"
            >
              <div className="w-11 h-11 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <product.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{product.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {product.description}
              </p>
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
