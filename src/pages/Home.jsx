import { useState } from "react";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";
import { generateShortCode, saveUrlMapping } from "../utils/api";

function Home() {
  const [urls, setUrls] = useState([]);

  const handleShorten = (originalUrl) => {
    const shortCode = generateShortCode();
    saveUrlMapping(shortCode, originalUrl);
    const shortUrl = `${window.location.origin}/${shortCode}`;
    setUrls([...urls, { originalUrl, shortUrl }]);
  };

  return (
    <>
      <UrlForm onShorten={handleShorten} />
      <UrlList urls={urls} />
    </>
  );
}

export default Home;
