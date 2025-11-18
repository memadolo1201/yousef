import { Scale, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#home", label: "الرئيسية" },
    { href: "#about", label: "من نحن" },
    { href: "#services", label: "الخبرات" },
    { href: "#articles", label: "مقالات" },
    { href: "#faq", label: "الأسئلة الشائعة" },
    { href: "#contact", label: "اتصل بنا" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Scale className="w-8 h-8 text-gold" strokeWidth={2.5} />
            <div className="text-right">
              <div className="text-gold font-bold text-xl font-serif">الأستاذ يوسف الدحماني</div>
              <div className="text-gold/80 text-sm">محامي معتمد</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-primary-foreground hover:text-gold transition-colors font-medium relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <Button 
              className="bg-gold hover:bg-gold-dark text-navy font-semibold transition-all hover:scale-105"
              onClick={() => window.open('https://wa.me/212662769891', '_blank')}
            >
              احجز استشارة
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gold p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gold/20">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-primary-foreground hover:text-gold transition-colors font-medium px-4 py-2"
                >
                  {link.label}
                </a>
              ))}
              <div className="px-4">
                <Button 
                  className="w-full bg-gold hover:bg-gold-dark text-navy font-semibold"
                  onClick={() => window.open('https://wa.me/212662769891', '_blank')}
                >
                  احجز استشارة
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
