import { useEffect } from "react";
import { Globe } from "lucide-react";

export default function LanguageSwitcher({ isTransparent = false, id = "google_translate_desktop" }) {
  useEffect(() => {
    // Fungsi inisialisasi Google Translate
    const initTranslate = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,id,ja,zh-CN,ms,es,fr,de,ar",
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          id
        );
      }
    };

    // Daftarkan ke window
    window.googleTranslateElementInit = initTranslate;

    // Load script jika belum ada, atau panggil langsung jika sudah terload
    if (!document.getElementById("google-translate-script")) {
      const addScript = document.createElement("script");
      addScript.id = "google-translate-script";
      addScript.type = "text/javascript";
      addScript.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      addScript.async = true;
      document.body.appendChild(addScript);
    } else if (window.google && window.google.translate) {
      initTranslate();
    }
  }, [id]);

  return (
    <div
      className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 transition-colors duration-300 ${
        isTransparent
          ? "border-white/30 bg-black/20 text-white backdrop-blur-md"
          : "border-black/10 bg-black/5 text-[#1a1a1a]"
      }`}
    >
      <Globe size={16} className={`shrink-0 ${isTransparent ? "text-white" : "text-[#1a1a1a]"}`} />
      
      {/* Container ID Unik dan Class Warna */}
      <div 
        id={id} 
        className={isTransparent ? "translate-dark" : "translate-light"} 
      />
    </div>
  );
}