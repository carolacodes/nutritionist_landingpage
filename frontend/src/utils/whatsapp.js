import { whatsappConfig } from '../config/whatsapp'

export function getWhatsAppUrl(message) {
  return `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(message)}`
}