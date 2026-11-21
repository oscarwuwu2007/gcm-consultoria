import { SOCIAL_ICONS } from "./socialIcons"

const WHATSAPP_URL =
  "https://wa.me/50683507466?text=" + encodeURIComponent("Hola, me gustaría recibir más información sobre GCM Consultoría.")

/** Botón flotante de WhatsApp, visible en todas las páginas. */
export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribirnos por WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-8 w-8 sm:h-9 sm:w-9">
        <path d={SOCIAL_ICONS["WhatsApp"]} />
      </svg>
    </a>
  )
}
