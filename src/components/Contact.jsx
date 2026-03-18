import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="contact-grid-upgrade">
          <div className="contact-info-side">
            <h2 className="title-medium">
              {isAr ? "تواصل معنا الآن" : "Contactez-nous aujourd'hui"}
            </h2>
            <p className="contact-subtitle">
              {isAr ? "نحن متاحون للرد على استفساراتكم وتقديم عروض أسعار مجانية." : "Nous sommes à votre disposition pour répondre à vos questions et vous fournir des devis gratuits."}
            </p>
            
            <div className="contact-cta-buttons">
              <a href="https://wa.me/213562775827?text=Bonjour, je souhaite un devis" className="contact-btn whatsapp-big">
                <MessageCircle size={28} />
                <div className="btn-text-stack">
                  <span className="small-label">{isAr ? "راسلنا عبر" : "Contactez-nous via"}</span>
                  <span className="main-label">WhatsApp</span>
                </div>
              </a>
              
              <a href="tel:0562775827" className="contact-btn phone-big">
                <Phone size={28} />
                <div className="btn-text-stack">
                  <span className="small-label">{isAr ? "اتصل بنا مباشرة" : "Appelez-nous directement"}</span>
                  <span className="main-label">0562 77 58 27</span>
                </div>
              </a>
            </div>

            <div className="contact-details-grid">
              <div className="detail-item">
                <MapPin className="text-primary" />
                <div>
                  <h4 className={isAr ? "text-right" : ""}>{isAr ? "العنوان" : "Adresse"}</h4>
                  <p>{isAr ? "مفتاح، البليدة، الجزائر" : "Meftah, Blida, Algérie"}</p>
                </div>
              </div>
              <div className="detail-item">
                <Mail className="text-primary" />
                <div>
                  <h4 className={isAr ? "text-right" : ""}>{isAr ? "البريد الإلكتروني" : "E-mail"}</h4>
                  <p>contact@dart-el-pentoura.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-map-side">
            <div className="map-card-upgrade">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12814.73459143399!2d3.210452!3d36.602287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e4e7e6f8f8f8f%3A0x8f8f8f8f8f8f8f8f!2sMeftah%2C%20Algeria!5e0!3m2!1sen!2sdz!4v1620000000000!5m2!1sen!2sdz" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
