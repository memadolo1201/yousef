import { HelpCircle, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "ما هي رسوم الاستشارة القانونية الأولى؟",
      answer: "نقدم استشارة أولية مجانية لمدة 30 دقيقة لتقييم قضيتك ومناقشة الخيارات المتاحة. بعد ذلك، يتم تحديد الرسوم بناءً على طبيعة القضية ومدى تعقيدها."
    },
    {
      question: "كم من الوقت تستغرق القضايا القانونية عادة؟",
      answer: "تختلف مدة القضايا بشكل كبير حسب نوعها وتعقيدها. القضايا البسيطة قد تستغرق بضعة أسابيع، بينما القضايا المعقدة قد تمتد لعدة أشهر أو سنوات. نحرص على تقديم تقدير زمني واقعي لكل قضية."
    },
    {
      question: "هل يمكنني التواصل معكم خارج أوقات العمل الرسمية؟",
      answer: "نعم، نوفر خدمة الطوارئ للقضايا العاجلة خارج أوقات العمل الرسمية. يمكنك التواصل معنا عبر الهاتف أو البريد الإلكتروني، وسنرد عليك في أقرب وقت ممكن."
    },
    {
      question: "ما هي المستندات التي أحتاجها للاستشارة الأولى؟",
      answer: "يُفضل إحضار جميع المستندات المتعلقة بقضيتك مثل العقود، المراسلات، الإشعارات الرسمية، وأي وثائق أخرى ذات صلة. هذا يساعدنا على تقديم استشارة أكثر دقة وشمولاً."
    },
    {
      question: "هل تقدمون خدمات التمثيل القانوني في جميع المدن المغربية؟",
      answer: "مقرنا الرئيسي في القنيطرة، لكن نقدم خدماتنا في جميع أنحاء المغرب. نتعاون مع شبكة من المحامين المحليين عند الحاجة لضمان أفضل تمثيل لعملائنا في مختلف المحاكم."
    },
    {
      question: "كيف يتم حساب أتعاب المحاماة؟",
      answer: "تُحدد الأتعاب بناءً على عدة عوامل: نوع القضية، الوقت المتوقع، التعقيد، والخبرة المطلوبة. نقدم عروض أسعار واضحة ومكتوبة قبل البدء في أي عمل قانوني، مع إمكانية الدفع على دفعات للقضايا الكبيرة."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-navy-light to-navy">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-6">
            <HelpCircle className="w-8 h-8 text-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4 font-serif">
            الأسئلة الشائعة
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            إجابات على الأسئلة الأكثر شيوعاً حول خدماتنا القانونية
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-navy-light/50 border border-gold/20 rounded-lg overflow-hidden hover:border-gold/40 transition-colors"
              >
                <AccordionTrigger className="px-6 py-5 text-right hover:no-underline group">
                  <div className="flex items-start gap-4 flex-1">
                    <ChevronDown className="w-5 h-5 text-gold shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    <span className="text-lg font-semibold text-gold text-right group-hover:text-gold-light transition-colors">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 pt-0">
                  <div className="mr-9 text-primary-foreground/80 leading-relaxed">
                    {faq.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-primary-foreground/70 mb-4">
            لم تجد إجابة لسؤالك؟
          </p>
          <button className="px-8 py-3 bg-gold hover:bg-gold-dark text-navy font-semibold rounded-lg transition-all hover:scale-105">
            تواصل معنا مباشرة
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
