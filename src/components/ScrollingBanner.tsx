import { Scale } from "lucide-react";

const ScrollingBanner = () => {
  const laws = [
    "قانون الأسرة",
    "القانون المدني",
    "قانون الشغل",
    "القانون التجاري",
    "قانون المسطرة المدنية",
    "القانون الجنائي",
    "قانون المسطرة الجنائية",
    "قانون الالتزامات والعقود",
    "قانون الشركات",
    "قانون التأمينات",
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-navy via-navy-light to-navy py-6 border-y border-gold/20">
      <div className="flex animate-scroll-seamless will-change-transform" style={{ width: 'max-content' }}>
        {/* Two identical sets for seamless infinite loop */}
        {[...Array(2)].map((_, setIndex) => (
          <div key={`set-${setIndex}`} className="flex">
            {laws.map((law, index) => (
              <div
                key={`${setIndex}-${index}`}
                className="flex items-center gap-3 mx-8 whitespace-nowrap flex-shrink-0"
              >
                <Scale className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-gold font-semibold text-lg">{law}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollingBanner;
