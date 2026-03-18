import React from 'react';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';
import '../styles/Testimonials.css';

const Testimonials = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const reviews = [
    { 
      id: 1, 
      name: isAr ? "أحمد ب." : "Ahmed B.", 
      text: isAr ? "أفضل متجر دهانات في المنطقة. الجودة عالمية والخدمة ممتازة." : "Excellente qualité de peinture. Les conseils fournis m'ont beaucoup aidé pour ma nouvelle maison.", 
      rating: 5,
      photo: "https://i.pravatar.cc/150?u=ahmed"
    },
    { 
      id: 2, 
      name: isAr ? "سارة ل." : "Sarah L.", 
      text: isAr ? "الخيارات واسعة جداً والألوان رائعة. شكراً على النصائح الاحترافية." : "Large choix de couleurs et service client très professionnel. Je recommande vivement !", 
      rating: 5,
      photo: "https://i.pravatar.cc/150?u=sarah"
    },
    { 
      id: 3, 
      name: isAr ? "كريم م." : "Karim M.", 
      text: isAr ? "تعاملنا معهم في عدة مشاريع صناعية وكانت النتائج مبهرة." : "Meilleur rapport qualité-prix à Blida. Peinture durable et facile à appliquer.", 
      rating: 5,
      photo: "https://i.pravatar.cc/150?u=karim"
    },
  ];

  return (
    <section className="testimonials section-padding bg-gray">
      <div className="container">
        <div className="section-header">
          <h2 className="title-medium">{isAr ? "آراء زبائننا" : "Avis clients"}</h2>
          <div className="title-underline"></div>
        </div>

        <div className="testimonials-grid">
          {reviews.map((review) => (
            <div key={review.id} className="testimonial-card">
              <div className="testimonial-header">
                <img src={review.photo} alt={review.name} className="author-photo" />
                <div className="author-meta">
                  <span className="author-name">{review.name}</span>
                  <div className="author-stars">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="testimonial-text">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
