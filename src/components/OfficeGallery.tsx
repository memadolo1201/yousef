import { useState } from "react";
import office1 from "@/assets/office-1.jpg";
import office2 from "@/assets/office-2.jpg";
import office3 from "@/assets/office-3.jpg";
import office4 from "@/assets/office-4.jpg";
import office5 from "@/assets/office-5.jpg";
import office6 from "@/assets/office-6.jpg";

const OfficeGallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { src: office1, title: "المكتب الرئيسي", description: "مكتب عملي مع مكتبة قانونية" },
    { src: office2, title: "قاعة الاجتماعات", description: "قاعة اجتماعات للاستشارات" },
    { src: office3, title: "الاستقبال", description: "منطقة استقبال مريحة للعملاء" },
    { src: office4, title: "المكتبة القانونية", description: "مكتبة المراجع والكتب القانونية" },
    { src: office5, title: "مكتب العمل", description: "مساحة عمل عملية ومريحة" },
    { src: office6, title: "الممر", description: "ممر مع شهادات وجوائز" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[hsl(var(--navy))] to-[hsl(var(--navy-light))]" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[hsl(var(--gold))]">
            مكتبنا
          </h2>
          <div className="w-24 h-1 bg-[hsl(var(--gold))] mx-auto mb-6"></div>
          <p className="text-lg text-[hsl(var(--gold-light))] max-w-2xl mx-auto">
            بيئة عمل احترافية مصممة لتوفير أفضل تجربة استشارية قانونية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
              style={{ boxShadow: "var(--shadow-luxury)" }}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--navy))] via-[hsl(var(--navy))]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 right-0 left-0 p-6">
                  <h3 className="text-xl font-bold text-[hsl(var(--gold))] mb-2">
                    {image.title}
                  </h3>
                  <p className="text-[hsl(var(--gold-light))] text-sm">
                    {image.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 left-4 text-[hsl(var(--gold))] text-4xl hover:text-[hsl(var(--gold-light))] transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img
            src={selectedImage}
            alt="عرض كامل"
            className="max-w-full max-h-full object-contain rounded-lg"
            style={{ boxShadow: "var(--shadow-gold)" }}
          />
        </div>
      )}
    </section>
  );
};

export default OfficeGallery;
