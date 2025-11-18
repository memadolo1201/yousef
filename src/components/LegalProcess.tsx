import { Phone, FileText, Users, Gavel, CheckCircle } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "الاتصال الأولي",
    description: "تواصل معنا عبر الهاتف أو البريد الإلكتروني أو زيارة مكتبنا لحجز موعد استشارة أولية",
  },
  {
    icon: FileText,
    number: "02",
    title: "الاستشارة القانونية",
    description: "نستمع لقضيتك بعناية، ندرس الوثائق والأدلة، ونقدم تحليلاً قانونياً شاملاً",
  },
  {
    icon: Users,
    number: "03",
    title: "وضع الاستراتيجية",
    description: "نضع خطة قانونية مخصصة تناسب احتياجاتك وأهدافك مع توضيح الخيارات المتاحة",
  },
  {
    icon: Gavel,
    number: "04",
    title: "التنفيذ والمتابعة",
    description: "نبدأ العمل على قضيتك بكل احترافية مع إبقائك على اطلاع مستمر بالتطورات",
  },
  {
    icon: CheckCircle,
    number: "05",
    title: "تحقيق النتائج",
    description: "نسعى جاهدين لتحقيق أفضل النتائج الممكنة لصالحك بكل كفاءة وفعالية",
  },
];

const LegalProcess = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-navy to-navy-light relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
            كيف نعمل
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            عملية واضحة ومنظمة لضمان أفضل النتائج القانونية لعملائنا
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative mb-12 last:mb-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="absolute right-8 top-24 w-0.5 h-20 bg-gradient-to-b from-gold/50 to-gold/10 hidden md:block" />
              )}
              
              <Card className="bg-navy-light/50 backdrop-blur-sm border-2 border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(194,154,108,0.2)]">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    {/* Step number and icon */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center mb-3">
                          <step.icon className="w-8 h-8 text-gold" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                          <span className="text-navy font-bold text-sm">{step.number}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gold mb-3 font-serif">
                        {step.title}
                      </h3>
                      <p className="text-primary-foreground/70 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <p className="text-primary-foreground/80 text-lg mb-6">
            هل أنت مستعد للبدء؟ تواصل معنا اليوم وسنبدأ العمل على قضيتك فوراً
          </p>
          <a
            href="#contact"
            className="inline-block bg-gold hover:bg-gold-dark text-navy font-bold px-8 py-3 rounded-lg transition-all hover:scale-105"
          >
            احجز استشارة الآن
          </a>
        </div>
      </div>
    </section>
  );
};

export default LegalProcess;
