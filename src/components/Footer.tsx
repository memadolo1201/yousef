import { Scale, Facebook, Instagram, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-luxury text-primary-foreground py-12 border-t border-gold/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-10 h-10 text-gold" strokeWidth={2.5} />
              <div>
                <div className="text-gold font-bold text-xl font-serif">يوسف الدحماني</div>
                <div className="text-gold/80 text-sm">محام بهيئة القنيطرة</div>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              مكتب متخصص في تقديم الخدمات القانونية المتميزة بأعلى معايير الجودة والاحترافية
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-primary-foreground/80 hover:text-gold transition-colors text-sm">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#about" className="text-primary-foreground/80 hover:text-gold transition-colors text-sm">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-gold transition-colors text-sm">
                  خدماتنا
                </a>
              </li>
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-gold transition-colors text-sm">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gold font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>زاوية شارع تونل وشارع سعيد الحاوي، الطبق الرايع، مكتب 13</li>
              <li><span dir="ltr" className="inline-block">+2126 62 76 98 91</span></li>
              <li>contact@youssefdahmani.ma</li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-all"
              >
                <Facebook className="w-5 h-5 text-gold" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-all"
              >
                <Instagram className="w-5 h-5 text-gold" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-all"
              >
                <Linkedin className="w-5 h-5 text-gold" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-all"
              >
                <Mail className="w-5 h-5 text-gold" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} يوسف الدحماني - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
