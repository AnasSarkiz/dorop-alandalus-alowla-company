import React from 'react';

interface FooterProps {
  language: 'ar' | 'en';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const copyright = language === 'ar' ? '© 2025 شركة دوروب الأندلس الاولى. جميع الحقوق محفوظة.' : '© 2025 Dorop Andalus Alowla Company. All rights reserved.';
  const location = language === 'ar' ? 'الموقع: الزاوية، ليبيا' : 'Location: Azzawiah, Libya';
  const emailLabel = language === 'ar' ? 'البريد الإلكتروني:' : 'Email:';
  const phoneLabel = language === 'ar' ? 'الهاتف:' : 'Phone:';

  return (
    <footer className="footer">
      <div className="container">
        <p>{copyright}</p>
        <div>
          <p>{location}</p>
          <p>{emailLabel} <a href="mailto:info@dorop-alandalus-alowla.com">info@dorop-alandalus-alowla.com</a></p>
          <p>{phoneLabel} <a href="tel:+218922243465">+218 922 243 465</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;