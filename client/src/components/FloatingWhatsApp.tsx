import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:shadow-[#25D366]/40 hover:scale-110 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center text-white"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-8 h-8 fill-current" />
      <span className="absolute w-full h-full rounded-full bg-[#25D366] animate-ping -z-10 opacity-30"></span>
    </a>
  );
}
