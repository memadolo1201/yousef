import { Shield, Award, Clock, Users, Scale, Heart } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const features = [
  {
    icon: Shield,
    title: "خبرة قانونية واسعة",
    description: "أكثر من 15 سنة من الخبرة في مختلف المجالات القانونية مع سجل حافل بالنجاحات",
  },
  {
    icon: Award,
    title: "احترافية عالية",
    description: "نلتزم بأعلى معايير المهنية والأخلاقيات في جميع القضايا التي نتعامل معها",
  },
  {
    icon: Clock,
    title: "استجابة سريعة",
    description: "نوفر استشارات عاجلة ونتابع قضاياكم بشكل مستمر لضمان أفضل النتائج",
  },
  {
    icon: Users,
    title: "تواصل مستمر",
    description: "نحرص على إبقائكم على اطلاع دائم بتطورات قضاياكم وتقديم المشورة اللازمة",
  },
  {
    icon: Scale,
    title: "حلول قانونية فعالة",
    description: "نقدم استراتيجيات قانونية مدروسة ومخصصة تناسب احتياجات كل عميل",
  },
  {
    icon: Heart,
    title: "اهتمام شخصي",
    description: "نعامل كل قضية باهتمام خاص ونضع مصلحة العميل في المقام الأول",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
            لماذا تختارنا؟
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            نقدم خدمات قانونية متميزة تجمع بين الخبرة والاحترافية والاهتمام الشخصي
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-navy/50 backdrop-blur-sm border-2 border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(194,154,108,0.2)] group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-gold mb-3 font-serif">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <div className="inline-block bg-gold/10 backdrop-blur-sm border-2 border-gold/30 rounded-lg p-8 max-w-3xl">
            <h3 className="text-2xl font-bold text-gold mb-4 font-serif">
              جاهزون لخدمتكم
            </h3>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              نحن ملتزمون بتقديم أفضل الخدمات القانونية لعملائنا. اتصل بنا اليوم للحصول على استشارة قانونية متخصصة تلبي احتياجاتك
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
