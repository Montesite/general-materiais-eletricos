import { Zap, Instagram, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-10 sm:py-12 lg:py-16 xl:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 xl:gap-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2 xl:pr-8">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-gold rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <span className="font-bold text-base sm:text-lg leading-tight block">General</span>
                <span className="text-accent text-xs font-medium leading-tight block">
                  Materiais Elétricos
                </span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 max-w-sm mb-4 sm:mb-6 text-sm sm:text-base">
              Sua parceira completa em materiais elétricos e de construção. Qualidade, variedade e os melhores preços da região.
            </p>
            <p className="text-accent italic font-medium text-sm sm:text-base">
              "Materiais de qualidade, energia para crescer"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Links rápidos</h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { href: '/#inicio', label: 'Início' },
                { href: '/#sobre', label: 'Sobre nós' },
                { href: '/#produtos', label: 'Produtos' },
                { href: '/vitrine', label: 'Vitrine' },
                { href: '/#contato', label: 'Contato' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm sm:text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contato</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-xs sm:text-sm">
                  São Carlos, 26<br />
                  Lagoa de Jacaraípe
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:generaleletricaeconstrucao@gmail.com"
                  className="text-primary-foreground/70 text-xs sm:text-sm hover:text-accent transition-colors break-all"
                >
                  generaleletricaeconstrucao@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <a
                  href="https://www.instagram.com/generaleletricaeconstrucoes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 text-xs sm:text-sm hover:text-accent transition-colors"
                >
                  @generaleletricaeconstrucoes
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 mt-8 sm:mt-10 lg:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-primary-foreground/50 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} General Materiais Elétricos. Todos os direitos reservados.
            </p>
            <p className="text-primary-foreground/50 text-xs sm:text-sm">
              CNPJ: 60.370.874/0001-62
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
