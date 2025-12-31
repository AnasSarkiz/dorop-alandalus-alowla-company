import { useState } from 'react';
import Navbar from './components/Navbar';
import Body from './components/Body';
import Footer from './components/Footer';

function App() {
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <div className={`app ${language}`}>
      <Navbar language={language} onToggleLanguage={toggleLanguage} />
      <Body language={language} />
      <Footer language={language} />
    </div>
  );
}

export default App;
