import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// When the visitor changes page, return the browser to the top.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

export default ScrollToTop;
