import { Award, Users, TrendingUp, Clock } from "lucide-react";
import lawyerProfile from "@/assets/lawyer-profile.jpg";

const stats = [
  { icon: Award, value: "15+", label: "سنوات خبرة" },
  { icon: Users, value: "500+", label: "عميل راضٍ" },
  { icon: TrendingUp, value: "95%", label: "نسبة النجاح" },
  { icon: Clock, value: "24/7", label: "دعم مستمر" },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-navy to-navy-light relative overflow-hidden">
      {/* Gold accent decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
              من نحن
            </h2>
            <div className="h-1 w-24 bg-gold mx-auto mb-6" />
            <p className="text-primary-foreground/70 text-lg">
              الخبرة والاحترافية في خدمة العدالة
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Lawyer Profile Image */}
            <div className="relative group animate-fade-in">
              <div className="absolute inset-0 bg-gold/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className="relative overflow-hidden rounded-2xl border-4 border-gold/30 group-hover:border-gold/50 transition-all duration-300">
                <img 
                  src={lawyerProfile} 
                  alt="الأستاذ يوسف الدحماني" 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy via-navy/90 to-transparent p-6">
                  <h3 className="text-2xl font-bold text-gold font-serif mb-2">الأستاذ يوسف الدحماني</h3>
                  <p className="text-primary-foreground/80">محامي معتمد - القنيطرة، المغرب</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 text-primary-foreground/90 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <p className="text-lg leading-relaxed">
                مكتب الأستاذ يوسف الدحماني للمحاماة والاستشارات القانونية، مكتب متخصص في تقديم الخدمات القانونية المتميزة في مختلف المجالات القانونية.
              </p>
              <p className="text-lg leading-relaxed">
                نحن نؤمن بأن العدالة حق للجميع، ولذلك نسعى جاهدين لتقديم أفضل الحلول القانونية لعملائنا بكل احترافية ومصداقية.
              </p>
              <p className="text-lg leading-relaxed">
                فريقنا يتمتع بخبرة واسعة في القانون المغربي، ونحرص على متابعة كل قضية بعناية فائقة لضمان تحقيق أفضل النتائج.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-navy-light/50 backdrop-blur-sm border-2 border-gold/20 rounded-lg p-6 text-center hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(194,154,108,0.2)] animate-fade-in hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/10 mb-4">
                  <stat.icon className="w-6 h-6 text-gold" />
                </div>
                <div className="text-3xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="bg-gold/10 backdrop-blur-sm border-2 border-gold/30 rounded-lg p-8 md:p-12 text-center relative overflow-hidden group hover:border-gold/50 transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="absolute top-0 right-0 text-9xl text-gold/10 font-serif leading-none">"</div>
            <p className="text-xl md:text-2xl font-serif text-primary-foreground italic relative z-10">
              "العدالة ليست مجرد كلمة، بل هي التزام نعيشه في كل قضية نتولاها"
            </p>
            <p className="text-gold mt-6 font-semibold text-lg">- الأستاذ يوسف الدحماني</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
