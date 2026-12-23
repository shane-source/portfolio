"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/**
 * Holds two pieces of state for the whole site:
 *  - dark: whether the lights are off (remembered in the browser for the next visit)
 *  - quoteOpen / quoteMode: whether the contact pop-up is showing, and on which tab
 * It lives in the root layout, so it survives moving between the home page and the door pages.
 */
const Ctx = createContext({ dark: false, toggle: () => {}, quoteOpen: false, quoteMode: "project", setQuoteMode: () => {}, openQuote: () => {}, closeQuote: () => {} });
export const useTheme = () => useContext(Ctx);

const KEY = "ms-theme";

export default function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteMode, setQuoteMode] = useState("project"); // "hire" or "project"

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

  // openQuote("hire") opens the pop-up on the hiring tab, openQuote("project") on the project tab.
  const openQuote = useCallback((mode) => {
    setQuoteMode(mode === "hire" ? "hire" : "project");
    setQuoteOpen(true);
  }, []);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  return <Ctx.Provider value={{ dark, toggle, quoteOpen, quoteMode, setQuoteMode, openQuote, closeQuote }}>{children}</Ctx.Provider>;
}
