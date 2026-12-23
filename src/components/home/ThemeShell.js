"use client";

import TopNav from "./TopNav";
import QuoteModal from "./QuoteModal";
import ChatButton from "./ChatButton";
import { useTheme } from "./ThemeProvider";

export { useTheme };

/**
 * The frame around the home page, the door pages and the pricing page:
 * the light/dark colours, the top bar, the chat button and the quote pop-up.
 */
export default function ThemeShell({ children }) {
  const { dark } = useTheme();
  return (
    <div id="top" className={`site min-h-screen ${dark ? "theme-dark" : ""}`}>
      <TopNav />
      {children}
      <ChatButton />
      <QuoteModal />
    </div>
  );
}
