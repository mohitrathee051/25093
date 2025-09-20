// Generates a random shortcode
export function generateShortCode(length = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Save mapping in localStorage
export function saveUrlMapping(shortCode, originalUrl) {
  if (typeof localStorage === "undefined") return null;
  let mappings = JSON.parse(localStorage.getItem("urlMappings") || "{}");
  mappings[shortCode] = {
    originalUrl,
    createdAt: new Date().toISOString(),
    expiry: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // default 30 min
    clicks: [],
  };
  localStorage.setItem("urlMappings", JSON.stringify(mappings));
  return shortCode;
}

export function getOriginalUrl(shortCode) {
  if (typeof localStorage === "undefined") return null;
  const mappings = JSON.parse(localStorage.getItem("urlMappings") || "{}");
  if (!mappings[shortCode]) return null;

  const now = new Date();
  if (new Date(mappings[shortCode].expiry) < now) return null; // expired

  return mappings[shortCode].originalUrl;
}

export function recordClick(shortCode) {
  if (typeof localStorage === "undefined") return;
  const mappings = JSON.parse(localStorage.getItem("urlMappings") || "{}");
  if (!mappings[shortCode]) return;
  mappings[shortCode].clicks.push({
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem("urlMappings", JSON.stringify(mappings));
}
