import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <Logo className="h-14 w-auto" showSubtitle={true} />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('terapias')}
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                Terapias
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('beneficios')}
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                Benefícios
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="bg-teal-600 text-white px-6 py-2.5 rounded-full hover:bg-teal-700 transition-colors font-medium"
              >
                Agendar Consulta
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-teal-600 transition-colors"
            >
              <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left text-gray-700 hover:text-teal-600 transition-colors font-medium py-2"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('terapias')}
                className="block w-full text-left text-gray-700 hover:text-teal-600 transition-colors font-medium py-2"
              >
                Terapias
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="block w-full text-left text-gray-700 hover:text-teal-600 transition-colors font-medium py-2"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('beneficios')}
                className="block w-full text-left text-gray-700 hover:text-teal-600 transition-colors font-medium py-2"
              >
                Benefícios
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="block w-full text-left text-gray-700 hover:text-teal-600 transition-colors font-medium py-2"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="block w-full bg-teal-600 text-white px-6 py-2.5 rounded-full hover:bg-teal-700 transition-colors font-medium text-center mt-2"
              >
                Agendar Consulta
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/5561984213444?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110"
        aria-label="WhatsApp"
      >
        <i className="ri-whatsapp-fill text-3xl"></i>
      </a>
    </>
  );
}
