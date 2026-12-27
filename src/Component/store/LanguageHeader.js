import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";


function Header() {
  const { language } = useContext(LanguageContext);

  const text = {
    en: "Welcome to Our Website",
    hi: "हमारी वेबसाइट में आपका स्वागत है",
  };

  return <h1>{text[language]}</h1>;
}

export default Header;