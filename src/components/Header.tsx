import { useState, useEffect } from 'react';
import { Menu, X, Zap, Store, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { href: '#inicio', label: 'Início', isAnchor: true },
  { href: '#sobre', label: 'Sobre', isAnchor: true },
  { href: '#produtos', label: 'Produtos', isAnchor: true },
  { href: '/vitrine', label: 'Vitrine', isAnchor: false },
  { href: '#contato', label: 'Contato', isAnchor: true },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isVitrinePage = location.pathname === '/vitrine';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-primary/95 backdrop-blur-md shadow-lg'
          : 'bg-primary'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center group-hover:shadow-gold transition-shadow duration-300">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <div className="hidden sm:block">
              <span className="text-primary-foreground font-bold text-lg leading-tight block">
                General
              </span>
              <span className="text-accent text-xs font-medium leading-tight block">
                Materiais Elétricos
              </span>
            </div>
          </Link>

          {/* Navigation - Different for Vitrine page */}
          {isVitrinePage ? (
            // Vitrine Page Navigation
            <div className="flex items-center gap-4">
              <Button
                asChild
                variant="ghost"
                className="text-primary-foreground hover:text-accent hover:bg-primary-foreground/10"
              >
                <Link to="/">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Link>
              </Button>
              <Button
                asChild
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-gold"
              >
                <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer">
                  Fale conosco
                </a>
              </Button>
            </div>
          ) : (
            // Main Site Navigation
            <>
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  link.isAnchor ? (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="text-primary-foreground/80 hover:text-accent font-medium transition-colors duration-300 text-sm uppercase tracking-wide"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-accent font-medium transition-colors duration-300 text-sm uppercase tracking-wide flex items-center gap-1"
                    >
                      <Store className="w-4 h-4" />
                      {link.label}
                    </Link>
                  )
                ))}
              </nav>

              {/* CTA Button */}
              <div className="hidden md:block">
                <Button
                  asChild
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-gold"
                >
                  <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer">
                    Fale conosco
                  </a>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-primary-foreground"
                aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </>
          )}
        </div>

        {/* Mobile Navigation - Only for main site */}
        {!isVitrinePage && isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-primary-foreground/10">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                link.isAnchor ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-primary-foreground/80 hover:text-accent font-medium transition-colors duration-300 text-sm uppercase tracking-wide py-2"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-primary-foreground/80 hover:text-accent font-medium transition-colors duration-300 text-sm uppercase tracking-wide py-2 flex items-center gap-2"
                  >
                    <Store className="w-4 h-4" />
                    {link.label}
                  </Link>
                )
              ))}
              <Button
                asChild
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold mt-2 w-full"
              >
                <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer">
                  Fale conosco
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
