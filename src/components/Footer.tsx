import { Zap, Instagram, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="font-bold text-lg leading-tight block">General</span>
                <span className="text-accent text-xs font-medium leading-tight block">
                  Materiais Elétricos
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/70 max-w-sm mb-6">
              Sua parceira completa em materiais elétricos e de construção. Qualidade, variedade e os melhores preços da região.
            </p>
            <p className="text-accent italic font-medium">
              "Materiais de qualidade, energia para crescer"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Links rápidos</h4>
            <ul className="space-y-3">
              {[
                { href: '#inicio', label: 'Início' },
                { href: '#sobre', label: 'Sobre nós' },
                { href: '#produtos', label: 'Produtos' },
                { href: '#contato', label: 'Contato' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  São Carlos, 26<br />
                  Lagoa de Jacaraípe
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:generaleletricaeconstrucao@gmail.com"
                  className="text-primary-foreground/70 text-sm hover:text-accent transition-colors break-all"
                >
                  generaleletricaeconstrucao@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="https://www.instagram.com/generaleletricaeconstrucoes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 text-sm hover:text-accent transition-colors"
                >
                  @generaleletricaeconstrucoes
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/50 text-sm text-center sm:text-left">
              © {currentYear} General Materiais Elétricos. Todos os direitos reservados.
            </p>
            <p className="text-primary-foreground/50 text-sm">
              CNPJ: 60.370.874/0001-62
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
