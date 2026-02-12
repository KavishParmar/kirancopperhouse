import { WhatsAppIcon } from './Icons.jsx';
import { whatsappLink } from '../data/site.js';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink('Hi Kiran Copper House, I need help with')}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl transition hover:scale-110"
      aria-label="Chat on WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
