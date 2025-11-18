import { FileText, Calendar, ArrowLeft } from "lucide-react";
import { Card } from "./ui/card";

const Articles = () => {
  const articles = [
    {
      title: "حقوق المستأجرين في القانون المغربي",
      excerpt: "دليل شامل لفهم حقوق المستأجرين والتزاماتهم وفقاً للقانون المغربي الحديث",
      date: "2024-03-15",
      category: "القانون العقاري"
    },
    {
      title: "إجراءات التقاضي في المحاكم التجارية",
      excerpt: "شرح مفصل للخطوات القانونية والمتطلبات للدعاوى التجارية",
      date: "2024-03-10",
      category: "القانون التجاري"
    },
    {
      title: "حماية حقوق الملكية الفكرية",
      excerpt: "كيفية حماية براءات الاختراع والعلامات التجارية في المغرب",
      date: "2024-03-05",
      category: "الملكية الفكرية"
    }
  ];

  return (
    <section id="articles" className="py-20 bg-gradient-to-b from-navy to-navy-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4 font-serif">
            مقالات قانونية
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            آخر المستجدات والتحليلات القانونية في مختلف المجالات
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {articles.map((article, index) => (
            <Card 
              key={index}
              className="bg-navy-light/50 border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--gold-rgb),0.2)] group cursor-pointer overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4 text-gold/70 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <span className="px-3 py-1 bg-gold/10 rounded-full text-gold text-xs">
                    {article.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gold mb-3 group-hover:text-gold-light transition-colors font-serif">
                  {article.title}
                </h3>
                
                <p className="text-primary-foreground/70 mb-6 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="flex items-center gap-2 text-gold group-hover:gap-3 transition-all">
                  <span className="text-sm font-semibold">اقرأ المزيد</span>
                  <ArrowLeft className="w-4 h-4" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gold/10 hover:bg-gold/20 text-gold border border-gold/30 rounded-lg font-semibold transition-all hover:scale-105 flex items-center gap-2 mx-auto">
            <FileText className="w-5 h-5" />
            عرض جميع المقالات
          </button>
        </div>
      </div>
    </section>
  );
};

export default Articles;
