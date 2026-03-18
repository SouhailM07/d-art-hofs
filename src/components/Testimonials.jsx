import React from 'react';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';
import '../styles/Testimonials.css';

const Testimonials = () => {
  const { t } = useTranslation();

  const reviews = [
    { id: 1, name: "Ahmed B.", text: "Excellente qualité de peinture. Les conseils fournis m'ont beaucoup aidé pour ma nouvelle maison.", rating: 5 },
    { id: 2, name: "Sarah L.", text: "Large choix de couleurs et service client très professionnel. Je recommande vivement !", rating: 5 },
    { id: 3, name: "Karim M.", text: "Meilleur rapport qualité-prix à Blida. Peinture durable et facile à appliquer.", rating: 4 },
  ];

  return (
    <section className="testimonials section-padding bg-gray">
      <div className="container">
        <div className="section-header">
          <h2 className="title-medium">Avis clients</h2>
          <div className="title-underline"></div>
        </div>

        <div className="testimonials-grid">
          {reviews.map((review) => (
            <div key={review.id} className="testimonial-card">
              <div className="quote-icon"><Quote size={32} /></div>
              <p className="testimonial-text">"{review.text}"</p>
              <div className="testimonial-author">
                <span className="author-name">{review.name}</span>
                <div className="author-stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
