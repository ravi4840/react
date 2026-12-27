import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";


function Home() {
  const { language } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Home Page",
      description: "This is a language selector project.",
    },
    hi: {
      title: "होम पेज",
      description: "यह एक भाषा चयन प्रोजेक्ट है।",
    },
  };

  return (
    <div>
      <h2>{content[language].title}</h2>
      <p>{content[language].description}</p>
    </div>
  );
}

export default Home;