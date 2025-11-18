import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";

interface LegalServiceDetailProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    title: string;
    mainTitle: string;
    description: string;
    services: string[];
    features: Array<{
      title: string;
      description: string;
    }>;
    interventionAreas: Array<{
      title: string;
      items: string[];
    }>;
  };
}

const LegalServiceDetail = ({ isOpen, onClose, service }: LegalServiceDetailProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-navy border-2 border-gold/30 text-primary-foreground max-w-4xl max-h-[90vh] overflow-y-auto animate-in fade-in-0 zoom-in-95 duration-300">
        <DialogHeader className="animate-in fade-in-0 slide-in-from-top-4 duration-500">
          <DialogTitle className="text-3xl font-serif font-bold text-gold text-right">
            {service.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8 py-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-150">
          {/* Main Description */}
          <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500 delay-200">
            <h3 className="text-2xl font-bold text-gold mb-4 font-serif">
              {service.mainTitle}
            </h3>
            <p className="text-primary-foreground/90 leading-relaxed text-lg whitespace-pre-line">
              {service.description}
            </p>
          </div>

          {/* Services List */}
          {service.services.length > 0 && (
            <div className="bg-navy-light/50 rounded-lg p-6 border border-gold/10 animate-in fade-in-0 slide-in-from-bottom-2 duration-500 delay-300">
              <h4 className="text-xl font-bold text-gold mb-4">خدماتنا تشمل:</h4>
              <ul className="space-y-3">
                {service.services.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                    <span className="text-primary-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Features */}
          {service.features.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-500 delay-[400ms]">
              {service.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-navy-light/80 to-navy/80 rounded-lg p-6 border border-gold/10 hover:border-gold/30 transition-all"
                >
                  <h5 className="text-lg font-bold text-gold mb-2">{feature.title}</h5>
                  <p className="text-primary-foreground/70 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Intervention Areas */}
          {service.interventionAreas.length > 0 && (
            <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500 delay-[500ms]">
              <h4 className="text-2xl font-bold text-gold mb-6 font-serif text-center">
                مجالات التدخل
              </h4>
              <div className="space-y-6">
                {service.interventionAreas.map((area, index) => (
                  <div key={index} className="bg-navy-light/30 rounded-lg p-6 border border-gold/10">
                    <h5 className="text-lg font-bold text-gold mb-4">{area.title}</h5>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {area.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-1" />
                          <span className="text-primary-foreground/80 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-gold rounded-lg p-8 text-center animate-in fade-in-0 scale-in-95 duration-500 delay-[600ms]">
            <h4 className="text-2xl font-bold text-navy mb-4 font-serif">
              هل تحتاج إلى مرافقة قانونية؟
            </h4>
            <p className="text-navy/80 mb-6">
              نحن هنا لمساعدتك في جميع احتياجاتك القانونية
            </p>
            <Button
              onClick={() => window.location.href = 'tel:+212662769891'}
              className="bg-navy hover:bg-navy-light text-gold font-bold transition-all hover:scale-105"
            >
              <ArrowLeft className="ml-2 h-5 w-5" />
              اتصل بنا الآن
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LegalServiceDetail;
