"use client";

import PullCord from "./PullCord";
import TopNav from "./TopNav";
import QuoteModal from "./QuoteModal";
import ChatButton from "./ChatButton";
import { useTheme } from "./ThemeProvider";

export { useTheme };

/**
 * The frame around the home page, the door pages and the pricing page:
 * the light/dark colours, the pull cord, the top bar, the chat button and the quote pop-up.
 */
export default function ThemeShell({ children }) {
  const { dark, toggle } = useTheme();
  return (
    <div id="top" className={`site min-h-screen ${dark ? "theme-dark" : ""}`}>
      <PullCord dark={dark} onPull={toggle} />
      <TopNav />
      {children}
      <ChatButton />
      <QuoteModal />
    </div>
  );
}
