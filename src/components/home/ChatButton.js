import Icon from "../Icon";
import { whatsappLink } from "@/data/site";

/** The small round button in the bottom-right corner. It opens a WhatsApp chat. */
export default function ChatButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1d2125] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)] ring-1 ring-black/5 transition hover:scale-105"
    >
      <Icon name="whatsapp" className="h-5 w-5" />
    </a>
  );
}
