import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Memaksa browser ke posisi paling atas saat rute/path berubah
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}