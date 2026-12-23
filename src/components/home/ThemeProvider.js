"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/**
 * Holds two pieces of state for the whole site:
 *  - dark: whether the lights are off (remembered in the browser for the next visit)
 *  - quoteOpen: whether the "Start a project" form is showing
 * It lives in the root layout, so it survives moving between the home page and the door pages.
 */
const Ctx = createContext({ dark: false, toggle: () => {}, quoteOpen: false, openQuote: () => {}, closeQuote: () => {} });
export const useTheme = () => useContext(Ctx);

const KEY = "ms-theme";

export default function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "dark") setDark(true);
    } catch {}
  }, []);

  const toggle = useCallback(() => {
    setDark((d) => {
      try {
        localStorage.setItem(KEY, d ? "light" : "dark");
      } catch {}
      return !d;
    });
  }, []);

  const openQuote = useCallback(() => setQuoteOpen(true), []);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  return <Ctx.Provider value={{ dark, toggle, quoteOpen, openQuote, closeQuote }}>{children}</Ctx.Provider>;
}
