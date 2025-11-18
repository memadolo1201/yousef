import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const testimonials = [
  {
    name: "أحمد المرابط",
    role: "رجل أعمال",
    content: "تعاملت مع الأستاذ يوسف في قضية معقدة وكانت النتيجة ممتازة. احترافية عالية واهتمام بالتفاصيل.",
    rating: 5,
  },
  {
    name: "فاطمة الزهراء",
    role: "صاحبة شركة",
    content: "أفضل محامي تعاملت معه. استشارات قانونية دقيقة وحلول فعالة. أنصح به بشدة.",
    rating: 5,
  },
  {
    name: "محمد السعيدي",
    role: "مستثمر عقاري",
    content: "خبرة واسعة في القانون العقاري. ساعدني في إتمام صفقات مهمة بكل سلاسة وأمان.",
    rating: 5,
  },
  {
    name: "سارة الإدريسي",
    role: "مديرة تنفيذية",
    content: "استشارات قانونية موثوقة ودعم مستمر. أشكر الأستاذ يوسف على احترافيته العالية.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-navy to-navy-light relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
            آراء عملائنا
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            نفخر بثقة عملائنا ورضاهم عن خدماتنا القانونية
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-navy-light/50 backdrop-blur-sm border-2 border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(194,154,108,0.2)] animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Quote className="w-10 h-10 text-gold/30 flex-shrink-0" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
                
                <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                  {testimonial.content}
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="text-gold font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gold">{testimonial.name}</h4>
                    <p className="text-sm text-primary-foreground/60">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          {[
            { number: "+500", label: "قضية ناجحة" },
            { number: "+15", label: "سنة خبرة" },
            { number: "98%", label: "رضا العملاء" },
            { number: "+300", label: "عميل راض" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-navy/50 backdrop-blur-sm border-2 border-gold/20 rounded-lg animate-fade-in"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2 font-serif">
                {stat.number}
              </div>
              <div className="text-primary-foreground/70 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
