import { Scale } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-luxury">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 mb-8 animate-fade-in">
            <Scale className="w-10 h-10 text-gold" />
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-primary-foreground animate-fade-in" style={{ animationDelay: "0.1s" }}>
            الأستاذ يوسف الدحماني
          </h1>

          <div className="h-1 w-32 bg-gradient-gold mx-auto mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }} />

          <p className="text-xl md:text-2xl text-gold mb-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            محام بهيئة القنيطرة
          </p>

          <p className="text-lg md:text-xl text-primary-foreground/90 mb-12 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
            خبرة قانونية متميزة في القانون المدني، الجنائي، والتجاري
            <br />
            <span className="text-gold">القنيطرة، المغرب</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Button 
              size="lg" 
              className="bg-gold hover:bg-gold-dark text-navy font-semibold shadow-gold transition-all hover:scale-105"
              onClick={() => window.open('https://wa.me/212662769891', '_blank')}
            >
              احجز استشارة
            </Button>
            <Button 
              size="lg" 
              className="bg-gold hover:bg-gold-dark text-navy font-semibold shadow-gold transition-all hover:scale-105"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              تواصل معنا
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-gold rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
