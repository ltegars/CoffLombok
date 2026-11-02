import { useEffect } from "react";
import { Globe } from "lucide-react";

// Bahasa default halaman: Inggris.
// Indonesia (id) wajib ada dan diletakkan tepat setelah bahasa default.
// Urutan ini juga menentukan urutan pilihan pada dropdown Google Translate.
const PAGE_LANGUAGE = "en";
const INCLUDED_LANGUAGES = [
  "en", // English (default)
  "id", // Bahasa Indonesia (wajib)
  "ar", // Arabic
  "ja", // Japanese
  "zh-CN", // Chinese (Simplified)
  "ms", // Malay
  "es", // Spanish
  "fr", // French
  "de", // German
];

export default function LanguageSwitcher({ isTransparent = false }) {
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: PAGE_LANGUAGE,
            includedLanguages: INCLUDED_LANGUAGES.join(","),
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const addScript = document.createElement("script");
      addScript.id = "google-translate-script";
      addScript.type = "text/javascript";
      addScript.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      addScript.async = true;
      document.body.appendChild(addScript);
    } else if (window.google && window.google.translate) {
      window.googleTranslateElementInit();
    }
  }, []);

  return (
    <div
      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
        isTransparent
          ? "border-white/30 bg-black/20 text-white backdrop-blur-md"
          : "border-black/10 bg-black/5 text-[#1a1a1a]"
      }`}
    >
      <Globe size={16} className={`shrink-0 ${isTransparent ? "text-white" : "text-[#1a1a1a]"}`} />
      <div
        id="google_translate_element"
        className={isTransparent ? "translate-dark" : "translate-light"}
      />
    </div>
  );
}