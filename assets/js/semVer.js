// ONLY FOR SEMANTIC VERSIONING!!

// the version comes from the html element's data-webver attribute.

const pageVersion = document.documentElement.dataset.webver?.trim();

if (pageVersion) { console.log(`current version: ${pageVersion}`); }
else { console.warn("missing or empty data-webver attribute on <html>; showing fallback."); }

export const webVersion = pageVersion || "Unable to retrieve version";