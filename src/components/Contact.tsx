import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";

const contactInfo = [
  {
    icon: Phone,
    title: "الهاتف",
    details: ["+2126 62 76 98 91"],
  },
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    details: ["contact@youssefdahmani.ma"],
  },
  {
    icon: MapPin,
    title: "العنوان",
    details: ["زاوية شارع تونل وشارع سعيد الحاوي، الطبق الرايع، مكتب 13", "قاعة قضاء الاختصاص (أمام المحكمة الابتدائية بالقنيطرة)"],
  },
  {
    icon: Clock,
    title: "ساعات العمل",
    details: ["الإثنين - الجمعة: 9:00 - 18:00", "السبت: 9:00 - 13:00"],
  },
];

const legalFields = [
  "القانون المدني",
  "القانون الجنائي",
  "القانون التجاري",
  "قانون الأسرة",
  "القانون العقاري",
  "قانون العمل",
  "القانون الإداري",
  "أخرى"
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    legalField: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format WhatsApp message
    const message = `*الاسم:* ${formData.name}\n*المجال القانوني:* ${formData.legalField}\n*الرسالة:*\n${formData.message}`;
    
    // WhatsApp number (remove spaces and format for URL)
    const phoneNumber = "212662769891";
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
      {/* Gold accent decorations */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4">
            اتصل بنا
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتكم وتقديم الاستشارات القانونية
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="bg-navy/50 backdrop-blur-sm border-2 border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(194,154,108,0.2)] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                      <info.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gold mb-2">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-sm text-primary-foreground/70">
                          {detail.startsWith('+') ? <span dir="ltr" className="inline-block">{detail}</span> : detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 bg-navy/50 backdrop-blur-sm border-2 border-gold/20 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gold mb-6 font-serif">
                أرسل لنا رسالة
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gold">
                    الاسم الكامل
                  </label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="أدخل اسمك الكامل"
                    className="bg-navy-light/50 border-2 border-gold/20 focus:border-gold text-primary-foreground placeholder:text-primary-foreground/50"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gold">
                    المجال القانوني
                  </label>
                  <Select
                    required
                    value={formData.legalField}
                    onValueChange={(value) => setFormData({ ...formData, legalField: value })}
                  >
                    <SelectTrigger className="bg-navy-light/50 border-2 border-gold/20 focus:border-gold text-primary-foreground">
                      <SelectValue placeholder="اختر المجال القانوني..." />
                    </SelectTrigger>
                    <SelectContent className="bg-navy border-2 border-gold/20">
                      {legalFields.map((field) => (
                        <SelectItem key={field} value={field} className="text-primary-foreground hover:bg-gold/10 focus:bg-gold/10">
                          {field}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gold">
                    رسالتك
                  </label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="اكتب رسالتك هنا..."
                    rows={5}
                    className="bg-navy-light/50 border-2 border-gold/20 focus:border-gold text-primary-foreground placeholder:text-primary-foreground/50 resize-none"
                  />
                </div>

                <Button type="submit" className="w-full bg-gold hover:bg-gold-dark text-navy font-bold py-3 transition-all hover:scale-105">
                  إرسال عبر واتساب
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Google Maps */}
        <div className="mt-16 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <Card className="bg-navy/50 backdrop-blur-sm border-2 border-gold/20 overflow-hidden">
            <CardContent className="p-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.8757891234567!2d-6.5863!3d34.2611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda759b3c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sTribunal%20de%20Premi%C3%A8re%20Instance%20de%20K%C3%A9nitra!5e1!3m2!1sen!2sma!4v1234567890123!5m2!1sen!2sma"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع المكتب"
                className="w-full"
              />
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <div className="inline-block bg-gold/10 backdrop-blur-sm border-2 border-gold/30 rounded-lg p-8 max-w-2xl">
            <h3 className="text-2xl font-bold text-gold mb-3 font-serif">
              هل تحتاج إلى استشارة عاجلة؟
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              اتصل بنا الآن للحصول على استشارة قانونية فورية من فريق من المحامين ذوي الخبرة
            </p>
            <Button className="bg-gold hover:bg-gold-dark text-navy font-bold px-8 py-3 transition-all hover:scale-105">
              اتصل الآن: <span dir="ltr" className="inline-block">+2126 62 76 98 91</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
