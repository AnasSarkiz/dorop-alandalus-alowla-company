import React from 'react';
import carImage from '../assets/car.jpg';

interface BodyProps {
  language: 'ar' | 'en';
}

const Body: React.FC<BodyProps> = ({ language }) => {
  const heading = language === 'ar' ? 'مرحبا بكم في شركة دوروب الأندلس الاولى' : 'Welcome to Dorop Andalus Alowla Company';
  const description = language === 'ar'
    ? 'في شركة دوروب الأندلس الاولى، نحن ملتزمون باستيراد وتوزيع السيارات عالية الجودة. مهمتنا هي توفير أفضل اختيار من السيارات لعملائنا من الشركات العالمية الرائدة، مما يضمن الموثوقية والأداء والأناقة. مع سنوات من الخبرة في صناعة السيارات، نفخر بخدمة العملاء الاستثنائية والأسعار التنافسية.'
    : 'At Dorop Andalus Alowla Company, we are dedicated to the import and distribution of high-quality automobiles. Our mission is to provide our clients with the finest selection of cars from leading global manufacturers, ensuring reliability, performance, and style. With years of experience in the automotive industry, we pride ourselves on exceptional customer service and competitive pricing.';
  const callText = language === 'ar' ? 'اتصل بنا' : 'Call Us';
  const emailText = language === 'ar' ? 'راسلنا' : 'Email Us';

  return (
    <main className="body">
      <div className="container">
        <h2>{heading}</h2>
        <img src={carImage} alt={language === 'ar' ? 'سيارة فاخرة' : 'Luxury Car'} className="car-image" />
        <p>{description}</p>
        <div>
          <a href="tel:+218922243465" className="button button-green">
            {callText}
          </a>
          <a href="mailto:info@dorop-alandalus-alowla.com" className="button button-blue">
            {emailText}
          </a>
        </div>
      </div>
    </main>
  );
};

export default Body;