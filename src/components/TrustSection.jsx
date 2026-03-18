import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Store, HeartHandshake, Award } from 'lucide-react';
import trustImg from '../assets/trust_interaction.png';
import '../styles/TrustSection.css';

const TrustSection = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const trustItems = [
    { 
      icon: <Store size={24} />, 
      title: isAr ? "متجر حقيقي في مفتاح" : "Magasin réel à Meftah",
      desc: isAr ? "تفضل بزيارتنا لتجربة الألوان والمنتجات مباشرة" : "Visitez-nous pour tester les couleurs et produits en direct"
    },
    { 
      icon: <Award size={24} />, 
      title: isAr ? "شراكة مع كبرى العلامات" : "Partenariat avec grandes marques",
      desc: isAr ? "نحن وكلاء معتمدون لأفضل العلامات التجارية" : "Agents agréés pour les meilleures marques du marché"
    },
    { 
      icon: <HeartHandshake size={24} />, 
      title: isAr ? "نصائح احترافية مخصصة" : "Conseils personnalisés",
      desc: isAr ? "فريقنا من الخبراء جاهز لمساعدتك في اختيارك" : "Notre équipe d'experts est là pour vous guider"
    },
    { 
      icon: <ShieldCheck size={24} />, 
      title: isAr ? "منتجات مختبرة ومضمونة" : "Produits testés et approuvés",
      desc: isAr ? "جودة مضمونة لكل مشاريعك السكنية والصناعية" : "Qualité garantie pour vos projets résidentiels et pros"
    }
  ];

  return (
    <section className="trust-section section-padding bg-gray">
      <div className="container">
        <div className="trust-grid">
          <div className="trust-content">
            <h2 className="title-medium">
              {isAr ? "لماذا يثق بنا المحترفون والأفراد" : "Pourquoi nous faire confiance"}
            </h2>
            <div className="title-underline ltr-only"></div>
            
            <div className="trust-items-list">
              {trustItems.map((item, i) => (
                <div key={i} className="trust-card">
                  <div className="trust-icon-box">{item.icon}</div>
                  <div className="trust-text">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="trust-visual">
            <div className="trust-image-wrapper">
              <img src={trustImg} alt="Professional interaction" className="trust-main-img" />
              <div className="trust-experience-badge">
                <span className="years">Meftah</span>
                <span className="label">Location</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
