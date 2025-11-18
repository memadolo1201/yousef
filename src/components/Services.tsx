import { Scale, Briefcase, Users, FileText, Building, Shield } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { useState } from "react";
import LegalServiceDetail from "./LegalServiceDetail";

const services = [
  {
    icon: Scale,
    title: "القانون المدني",
    description: "استشارات وقضايا الأحوال الشخصية، العقود، والملكية",
  },
  {
    icon: Shield,
    title: "القانون الجنائي",
    description: "الدفاع في القضايا الجنائية والجنح والمخالفات",
  },
  {
    icon: Briefcase,
    title: "القانون التجاري",
    description: "قانون الشركات، العقود التجارية، والنزاعات التجارية",
  },
  {
    icon: Building,
    title: "القانون العقاري",
    description: "عقود البيع والإيجار، النزاعات العقارية، والتسجيل",
  },
  {
    icon: Users,
    title: "قانون الأسرة",
    description: "الطلاق، الحضانة، النفقة، والميراث",
  },
  {
    icon: FileText,
    title: "الاستشارات القانونية",
    description: "استشارات قانونية شاملة لكافة المجالات",
  },
];

const legalServicesDetails = {
  "القانون التجاري": {
    title: "القانون التجاري",
    mainTitle: "لجميع أنشطتكم التجارية - يمكنكم الاعتماد علينا",
    description: `القانون التجاري هو فرع من القانون ينظم على وجه التحديد أنشطة الإنتاج والتوزيع والخدمات. يساعد المكتب الفاعلين الأفراد والشركات، ولا سيما الشركات ذات المسؤولية المحدودة والشركات المساهمة.

يتدخل المكتب بصفته مستشاراً لضمان الدفاع عن حقوق ومصالح عملائه في جميع مجالات القانون التجاري.

يضمن المكتب علاقة قرب بفضل الخبرة والتجربة القائمة على الاستجابة السريعة.`,
    services: [
      "استرداد الديون",
      "صياغة العقود (إدارة، امتياز، توزيع...)",
      "صياغة الشروط العامة للبيع والشراء",
      "متابعة الوثائق التجارية (فواتير، أوامر الشراء)",
      "إدارة النزاعات التجارية التعاقدية",
    ],
    features: [
      {
        title: "مرافقة شخصية",
        description: "تحليل دقيق لنشاطك للحصول على نصائح مكيفة مع قطاعك",
      },
      {
        title: "خبرة في قانون الأعمال",
        description: "إتقان تام للقواعد القانونية المنظمة للتجارة والشركات",
      },
      {
        title: "استجابة سريعة ومتابعة مستمرة",
        description: "نضمن تكفلاً سريعاً وفعالاً باحتياجاتكم",
      },
    ],
    interventionAreas: [
      {
        title: "صياغة والتفاوض على العقود التجارية",
        items: [
          "عقود الشراكة التجارية",
          "عقود التوزيع والامتياز",
          "عقود التوريد",
          "اتفاقيات السرية",
        ],
      },
      {
        title: "إدارة النزاعات والمنازعات التجارية",
        items: [
          "التحكيم التجاري",
          "الوساطة في النزاعات",
          "التقاضي أمام المحاكم التجارية",
          "إجراءات التنفيذ",
        ],
      },
      {
        title: "إنشاء ومتابعة قانونية للشركات التجارية",
        items: [
          "تأسيس الشركات",
          "التعديلات القانونية",
          "الاندماج والاستحواذ",
          "حل الشركات",
        ],
      },
      {
        title: "استرداد الديون التجارية",
        items: [
          "وضع استراتيجيات الاسترداد الودي والقضائي",
          "إدارة أوامر الأداء والاستدعاءات للدفع",
          "المرافقة في إجراءات الحجز وتنفيذ الأحكام القضائية",
          "متابعة النزاعات مع المدينين لزيادة استرداد الديون",
        ],
      },
    ],
  },
  "القانون المدني": {
    title: "القانون المدني",
    mainTitle: "لجميع شؤونكم المدنية - خبرة قانونية شاملة",
    description: `القانون المدني ينظم العلاقات بين الأفراد والكيانات الخاصة. يقدم المكتب استشارات متخصصة في جميع مجالات القانون المدني.

نحن نساعدك في حل النزاعات المدنية وحماية حقوقك القانونية بكفاءة واحترافية عالية.`,
    services: [
      "صياغة العقود المدنية",
      "قضايا المسؤولية المدنية",
      "النزاعات العقارية",
      "قضايا الأحوال الشخصية",
      "استشارات قانونية مدنية شاملة",
    ],
    features: [
      {
        title: "خبرة واسعة",
        description: "سنوات من الخبرة في القضايا المدنية المعقدة",
      },
      {
        title: "نهج استراتيجي",
        description: "نضع استراتيجيات قانونية فعالة لكل حالة",
      },
      {
        title: "دفاع قوي",
        description: "ندافع بقوة عن حقوقك ومصالحك",
      },
    ],
    interventionAreas: [
      {
        title: "العقود والالتزامات",
        items: [
          "صياغة ومراجعة العقود",
          "النزاعات التعاقدية",
          "تنفيذ الالتزامات",
          "فسخ العقود",
        ],
      },
      {
        title: "المسؤولية المدنية",
        items: [
          "التعويضات عن الأضرار",
          "المسؤولية التقصيرية",
          "المسؤولية العقدية",
          "تقييم الأضرار",
        ],
      },
    ],
  },
  "القانون الجنائي": {
    title: "القانون الجنائي",
    mainTitle: "دفاع قوي عن حقوقك - محامي جنائي متخصص",
    description: `القانون الجنائي يتعلق بالجرائم والعقوبات. يوفر المكتب دفاعاً قوياً ومتخصصاً في جميع القضايا الجنائية.

نحن نضمن حماية حقوقك والدفاع عنك بكل الوسائل القانونية المتاحة.`,
    services: [
      "الدفاع في القضايا الجنائية",
      "تمثيل المتهمين والضحايا",
      "المرافعة أمام المحاكم",
      "الاستئناف والنقض",
      "الإفراج المؤقت",
    ],
    features: [
      {
        title: "دفاع متخصص",
        description: "خبرة عميقة في القضايا الجنائية المعقدة",
      },
      {
        title: "متابعة دقيقة",
        description: "نتابع كل مراحل القضية بدقة واهتمام",
      },
      {
        title: "سرية تامة",
        description: "نضمن السرية المطلقة لجميع المعلومات",
      },
    ],
    interventionAreas: [
      {
        title: "الجنايات والجنح",
        items: [
          "جرائم الأموال",
          "جرائم الأشخاص",
          "جرائم الشيك",
          "جرائم المخدرات",
        ],
      },
      {
        title: "الإجراءات الجنائية",
        items: [
          "البحث التمهيدي",
          "التحقيق الإعدادي",
          "المحاكمة",
          "الطعون",
        ],
      },
    ],
  },
  "القانون العقاري": {
    title: "القانون العقاري",
    mainTitle: "لجميع معاملاتكم العقارية - خبرة موثوقة",
    description: `القانون العقاري ينظم كل ما يتعلق بالعقارات والملكية العقارية. يقدم المكتب خدمات قانونية متكاملة في المجال العقاري.

نساعدك في جميع معاملاتك العقارية بأمان واحترافية.`,
    services: [
      "صياغة عقود البيع والشراء",
      "عقود الكراء والإيجار",
      "النزاعات العقارية",
      "التحفيظ العقاري",
      "استشارات عقارية",
    ],
    features: [
      {
        title: "خبرة عقارية",
        description: "معرفة شاملة بالقوانين العقارية المغربية",
      },
      {
        title: "معاملات آمنة",
        description: "نضمن سلامة معاملاتك العقارية",
      },
      {
        title: "متابعة إدارية",
        description: "نتابع جميع الإجراءات الإدارية",
      },
    ],
    interventionAreas: [
      {
        title: "المعاملات العقارية",
        items: [
          "البيع والشراء",
          "الهبة والوصية",
          "القسمة",
          "الشفعة",
        ],
      },
      {
        title: "النزاعات العقارية",
        items: [
          "دعاوى الملكية",
          "دعاوى الحيازة",
          "طرد المكتري",
          "التعويضات",
        ],
      },
    ],
  },
  "قانون الأسرة": {
    title: "قانون الأسرة",
    mainTitle: "لجميع قضايا الأسرة - مرافقة قانونية حساسة",
    description: `قانون الأسرة ينظم العلاقات الأسرية والأحوال الشخصية. يقدم المكتب مرافقة قانونية متخصصة في قضايا الأسرة.

نحن نتفهم حساسية هذه القضايا ونقدم الدعم القانوني اللازم بكل احترافية وسرية.`,
    services: [
      "قضايا الطلاق",
      "الحضانة والزيارة",
      "النفقة",
      "الميراث والوصية",
      "الولاية والوصاية",
    ],
    features: [
      {
        title: "حساسية ومهنية",
        description: "نتعامل مع قضاياكم بحساسية واحترافية",
      },
      {
        title: "حلول ودية",
        description: "نسعى للحلول الودية قدر الإمكان",
      },
      {
        title: "حماية الحقوق",
        description: "نحمي حقوق جميع أفراد الأسرة",
      },
    ],
    interventionAreas: [
      {
        title: "الزواج والطلاق",
        items: [
          "عقود الزواج",
          "إجراءات الطلاق",
          "التطليق",
          "الخلع",
        ],
      },
      {
        title: "حقوق الأطفال",
        items: [
          "الحضانة",
          "حق الزيارة",
          "النفقة",
          "النسب",
        ],
      },
    ],
  },
  "الاستشارات القانونية": {
    title: "الاستشارات القانونية",
    mainTitle: "استشارات قانونية شاملة - لجميع احتياجاتكم",
    description: `نقدم استشارات قانونية متخصصة في جميع المجالات القانونية. فريقنا مستعد لتقديم النصح والإرشاد القانوني اللازم.

سواء كنت فرداً أو شركة، نحن هنا لمساعدتك في فهم حقوقك والتزاماتك القانونية.`,
    services: [
      "استشارات قانونية عامة",
      "دراسة الملفات القانونية",
      "إعداد المذكرات القانونية",
      "التمثيل القانوني",
      "الوساطة والتحكيم",
    ],
    features: [
      {
        title: "استشارات متخصصة",
        description: "نصائح قانونية دقيقة ومتخصصة",
      },
      {
        title: "توفر دائم",
        description: "نحن متاحون للرد على استفساراتكم",
      },
      {
        title: "تكلفة معقولة",
        description: "أسعار تنافسية وعادلة",
      },
    ],
    interventionAreas: [
      {
        title: "الاستشارات المتنوعة",
        items: [
          "استشارات مدنية",
          "استشارات تجارية",
          "استشارات جنائية",
          "استشارات عقارية",
        ],
      },
    ],
  },
};

const Services = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-navy to-navy-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
            الخبرات القانونية
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            نقدم خدمات قانونية متكاملة بأعلى معايير الجودة والاحترافية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group bg-navy/50 backdrop-blur-sm border-2 border-gold/20 hover:border-gold transition-all duration-500 hover:shadow-[0_0_30px_rgba(194,154,108,0.3)] animate-fade-in cursor-pointer hover:scale-105 hover:bg-navy/70"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedService(service.title)}
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-6 group-hover:bg-gold/20 transition-all duration-300 group-hover:scale-110">
                  <service.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-gold mb-4 font-serif">
                  {service.title}
                </h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Legal Service Detail Modals */}
      {selectedService && legalServicesDetails[selectedService as keyof typeof legalServicesDetails] && (
        <LegalServiceDetail
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          service={legalServicesDetails[selectedService as keyof typeof legalServicesDetails]}
        />
      )}
    </section>
  );
};

export default Services;
