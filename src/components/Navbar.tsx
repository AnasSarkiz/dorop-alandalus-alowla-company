interface NavbarProps {
  language: 'ar' | 'en';
  onToggleLanguage: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ language, onToggleLanguage }) => {
  const title = language === 'ar' ? 'شركة دوروب الأندلس الاولى' : 'Dorop Andalus Alowla Company';
  const buttonText = language === 'ar' ? 'English' : 'العربية';

  return (
    <nav className="navbar">
      <div className="container">
        <h1>{title}</h1>
        <button onClick={onToggleLanguage} className="lang-button">{buttonText}</button>
      </div>
    </nav>
  );
};

export default Navbar;