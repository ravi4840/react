import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";


function LanguageSelector() {
  const { language, setLanguage } =
    useContext(LanguageContext);

  return (
    <div>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">Hindi</option>
      </select>
    </div>
  );
}

export default LanguageSelector;