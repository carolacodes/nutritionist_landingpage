import { useEffect, useState } from 'react'
import whatsappIcon from '../../assets/icons/WhatsApp.svg.webp'
import { getWhatsAppUrl } from '../../utils/whatsapp.js'
import { whatsappConfig } from '../../config/whatsapp.js'

function WhatsAppButton() {
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setShowMessage(true)
    }, 3500)

    const hideTimer = setTimeout(() => {
      setShowMessage(false)
    }, 9000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {showMessage && (
        <div className="whatsapp-message">
          ¿Tenés dudas? Escribime por WhatsApp
        </div>
      )}

      <a
        href={getWhatsAppUrl(whatsappConfig.messages.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="whatsapp-floating-button"
      >
        <img
          src={whatsappIcon}
          alt=""
          className="w-9 h-9 md:w-10 md:h-10 object-contain"
        />
      </a>
    </div>
  )
}

export default WhatsAppButton