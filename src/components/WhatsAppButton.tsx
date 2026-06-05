import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5500000000000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[90] w-[60px] h-[60px] rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
      style={{
        backgroundColor: 'var(--whatsapp)',
        boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)',
        animation: 'whatsappPulse 2s infinite',
      }}
      aria-label="WhatsApp"
    >
      <MessageCircle size={28} className="text-white" fill="white" />
      <style>{`
        @keyframes whatsappPulse {
          0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4); }
          70% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
          100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
        }
      `}</style>
    </a>
  );
}
