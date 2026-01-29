import { Wrench, Cable, Layers, Droplets, Building2, Lightbulb, Plug, Package, Store, ArrowRight, ShoppingBag, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import productToolsImage from '@/assets/product-tools.jpg';
import productCablesImage from '@/assets/product-cables.jpg';
import productLightingImage from '@/assets/product-lighting.jpg';
import productConstructionImage from '@/assets/product-construction.jpg';
import bgProducts from '@/assets/bg-products.jpg';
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
    <section id="produtos" className="py-12 sm:py-16 md:py-20 lg:py-28 xl:py-32 2xl:py-40 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgProducts})` }}
      >
        <div className="absolute inset-0 bg-secondary/85" />
      </div>
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12 lg:mb-16 xl:mb-20">
          <span className="text-accent font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 block">
            Nossos produtos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 sm:mb-6">
            Tudo o que você <span className="text-gradient-gold">precisa</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg lg:text-xl px-2">
            Oferecemos uma linha completa de produtos para materiais elétricos, hidráulicos e de construção com qualidade garantida.
          </p>
        </div>

        {/* Featured Products with Images */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 xl:gap-8 mb-8 sm:mb-10 lg:mb-12 xl:mb-16">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden border border-border hover:border-accent/50 hover:shadow-elevated transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-36 sm:h-44 md:h-48 lg:h-52 xl:h-44 2xl:h-52 overflow-hidden">
                <img
                  src={product.image}
                  alt={`Produtos de ${product.title.toLowerCase()} disponíveis na General Materiais Elétricos`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-gold rounded-lg sm:rounded-xl flex items-center justify-center shadow-gold">
                    <product.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4 sm:p-5 lg:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{product.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                  {product.description}
                </p>
                <ul className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  {product.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5 sm:gap-2"
                    >
                      <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Other Products */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 xl:gap-6 mb-8 sm:mb-10 lg:mb-12 xl:mb-16">
          {otherProducts.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-lg sm:rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 xl:p-8 border border-border hover:border-accent/50 hover:shadow-card transition-all duration-300 hover-lift"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-accent/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-accent/20 transition-colors">
                <product.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
              </div>
              <h3 className="text-sm sm:text-base lg:text-lg font-bold text-foreground mb-1 sm:mb-2">{product.title}</h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed hidden sm:block">
                {product.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vitrine CTA Section */}
        <div className="mb-10 sm:mb-12 lg:mb-16 xl:mb-20">
          <div className="relative rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden bg-gradient-hero">
            {/* Decorative Elements - hidden on mobile */}
            <div className="hidden sm:block absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="hidden sm:block absolute bottom-0 left-0 w-36 md:w-48 h-36 md:h-48 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="hidden md:block absolute top-4 left-4 w-12 lg:w-16 h-12 lg:h-16 border-l-2 border-t-2 border-accent/30" />
            <div className="hidden md:block absolute bottom-4 right-4 w-12 lg:w-16 h-12 lg:h-16 border-r-2 border-b-2 border-accent/30" />
            
            <div className="relative z-10 p-5 sm:p-8 md:p-10 lg:p-16 xl:p-20">
              <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 xl:gap-16 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-accent/30 bg-accent/10 mb-4 sm:mb-6">
                    <Store className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                    <span className="text-accent text-xs sm:text-sm font-medium">Vitrine online</span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-primary-foreground mb-3 sm:mb-4 lg:mb-6">
                    Explore nossa <span className="text-gradient-gold">vitrine completa</span>
                  </h3>
                  
                  <p className="text-primary-foreground/70 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-xl">
                    Navegue por todo o nosso catálogo de produtos com preços atualizados, fotos e descrições detalhadas. Encontre tudo o que você precisa em um só lugar!
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 shadow-gold w-full sm:w-auto"
                    >
                      <Link to="/vitrine">
                        Acessar vitrine
                        <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover-lift">
                    <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 text-accent mx-auto mb-2 sm:mb-3" />
                    <h4 className="text-primary-foreground font-semibold text-sm sm:text-base mb-1">Catálogo completo</h4>
                    <p className="text-primary-foreground/60 text-xs sm:text-sm hidden sm:block">Todos os produtos disponíveis</p>
                  </div>
                  <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover-lift">
                    <Tag className="w-8 h-8 sm:w-10 sm:h-10 text-accent mx-auto mb-2 sm:mb-3" />
                    <h4 className="text-primary-foreground font-semibold text-sm sm:text-base mb-1">Preços atualizados</h4>
                    <p className="text-primary-foreground/60 text-xs sm:text-sm hidden sm:block">Sempre o melhor valor</p>
                  </div>
                  <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover-lift col-span-2">
                    <div className="flex items-center justify-center gap-2 text-accent mb-1 sm:mb-2">
                      <span className="text-2xl sm:text-3xl font-bold">500+</span>
                      <span className="text-base sm:text-lg">produtos</span>
                    </div>
                    <p className="text-primary-foreground/60 text-xs sm:text-sm">Disponíveis na nossa vitrine online</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl bg-primary w-full sm:w-auto">
            <div className="text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-bold text-primary-foreground mb-1">
                Não encontrou o que procura?
              </h3>
              <p className="text-primary-foreground/70 text-xs sm:text-sm">
                Entre em contato e solicite um orçamento personalizado.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-gold whitespace-nowrap w-full sm:w-auto"
            >
              <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* Markets */}
        <div className="mt-12 sm:mt-16 lg:mt-20 xl:mt-28">
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center mb-6 sm:mb-8 lg:mb-10 xl:mb-14">
            Mercados de <span className="text-gradient-gold">atuação</span>
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 xl:gap-6">
            {[
              { title: 'Construção civil', desc: 'Residencial, comercial e industrial' },
              { title: 'Infraestrutura', desc: 'Rodovias, aeroportos e energia' },
              { title: 'Indústria', desc: 'Automotiva, alimentícia e farmacêutica' },
              { title: 'Comércio', desc: 'Lojas, distribuidores e revendedores' },
            ].map((market, index) => (
              <div
                key={index}
                className="text-center p-4 sm:p-5 lg:p-6 xl:p-8 rounded-lg sm:rounded-xl lg:rounded-2xl bg-card border border-border"
              >
                <h4 className="font-semibold text-foreground text-sm sm:text-base mb-1">{market.title}</h4>
                <p className="text-muted-foreground text-xs sm:text-sm hidden sm:block">{market.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
