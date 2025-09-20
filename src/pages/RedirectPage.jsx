import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getOriginalUrl, recordClick } from "../utils/api";

function RedirectPage() {
  const { shortCode } = useParams();

  useEffect(() => {
    const url = getOriginalUrl(shortCode);
    if (url) {
      recordClick(shortCode);
      window.location.href = url;
    } else {
      alert("Shortcode not found or expired!");
    }
  }, [shortCode]);

  return <h2>Redirecting...</h2>;
}

export default RedirectPage;
