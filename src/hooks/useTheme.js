import { useCallback, useEffect, useState } from "react";

const KEY = "nm-theme";

const current = () =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

export default function useTheme() {
  const [theme, setTheme] = useState(current);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#14120f" : "#faf7f0");
    try {
      localStorage.setItem(KEY, theme);
    } catch (e) {
      /* storage unavailable — theme just won't persist */
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  return { theme, toggle };
}
