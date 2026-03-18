import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        products: "Produits",
        categories: "Gammes",
        gallery: "Réalisations",
        contact: "Contact"
      },
      hero: {
        title: "Transformez vos espaces avec des couleurs premium",
        subtitle: "Peintures bâtiment, bois, industrie et carrosserie",
        cta_products: "Voir nos produits",
        cta_contact: "Contactez-nous",
        badges: [
          "Produits originaux",
          "Conseils professionnels",
          "Prix compétitifs"
        ]
      },
      categories: {
        title: "Nos Gammes",
        items: {
          batiment: "Peinture bâtiment",
          bois: "Peinture bois",
          industrielle: "Peinture industrielle",
          carrosserie: "Peinture carrosserie",
          decoration: "Décoration intérieure"
        }
      },
      why_us: {
        title: "Pourquoi nous choisir",
        items: [
          "Produits de qualité premium",
          "Conseils professionnels",
          "Prix compétitifs",
          "Large choix de couleurs",
          "Disponible pour particuliers et professionnels"
        ]
      },
      contact: {
        title: "Contactez-nous",
        name: "Nom complet",
        phone: "Numéro de téléphone",
        message: "Votre message",
        submit: "Envoyer le message",
        whatsapp: "Discuter sur WhatsApp"
      },
      footer: {
        rights: "© 2026 D'art El Pentoura. Tous droits réservés.",
        location: "Meftah, Blida, Algérie"
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: "الرئيسية",
        products: "المنتجات",
        categories: "التصنيفات",
        gallery: "إنجازاتنا",
        contact: "اتصل بنا"
      },
      hero: {
        title: "ارتقِ بمساحتك بألوان فاخرة",
        subtitle: "دهانات المباني، الخشب، الصناعية ودهانات السيارات",
        cta_products: "تصفح منتجاتنا",
        cta_contact: "اتصل بنا",
        badges: [
          "منتجات أصلية",
          "نصائح مهنية",
          "أسعار تنافسية"
        ]
      },
      categories: {
        title: "مجموعاتنا",
        items: {
          batiment: "دهانات المباني",
          bois: "دهانات الخشب",
          industrielle: "دهانات صناعية",
          carrosserie: "دهانات السيارات",
          decoration: "الديكور الداخلي"
        }
      },
      why_us: {
        title: "لماذا تختارنا",
        items: [
          "منتجات ذات جودة عالية",
          "نصائح مهنية",
          "أسعار تنافسية",
          "مجموعة واسعة من الألوان",
          "متوفر للأفراد والمحترفين"
        ]
      },
      contact: {
        title: "اتصل بنا",
        name: "الاسم الكامل",
        phone: "رقم الهاتف",
        message: "رسالتك",
        submit: "إرسال الرسالة",
        whatsapp: "تحدث معنا عبر واتساب"
      },
      footer: {
        rights: "© 2026 دار البنتورة. جميع الحقوق محفوظة.",
        location: "مفتاح، البليدة، الجزائر"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "fr",
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
