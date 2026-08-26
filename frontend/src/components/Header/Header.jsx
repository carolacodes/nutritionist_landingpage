import Button from '../Button/Button.jsx'
import { useLanguage } from '../../context/useLanguage.js'
import { getWhatsAppUrl } from '../../utils/whatsapp.js'
import { whatsappConfig } from '../../config/whatsapp.js'

function Header() {
  const { t, language, toggleLanguage } = useLanguage()

  return (
    <header className="bg-surface/80 dark:bg-surface/80 backdrop-blur-xl docked full-width top-0 sticky z-50 bg-transparent flat no shadows flex justify-between items-center px-8 py-4 max-w-container-max mx-auto">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-3xl" data-icon="nutrition">
          nutrition
        </span>
        <span className="text-headline-sm font-headline-sm font-bold text-primary dark:text-primary-fixed">{t.brand}</span>
      </div>
      <nav className="hidden md:flex gap-8 items-center">
        {t.nav.map(({ label, href }, index) => (
          <a
            className={
              index === 0
                ? 'text-primary dark:text-primary-fixed border-b-2 border-primary pb-1 text-label-bold font-label-bold'
                : 'text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-primary-fixed transition-colors text-label-bold font-label-bold'
            }
            href={href}
            key={href}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <Button
          className="text-label-bold font-label-bold text-on-surface-variant hover:text-primary transition-colors"
          onClick={toggleLanguage}
        >
          {language === 'es' ? 'EN' : 'ES'}
        </Button>
        <a
          href={getWhatsAppUrl(whatsappConfig.messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FB6107] text-white px-6 py-3 rounded-[18px] font-button text-button hover:-translate-y-1 transition-transform shadow-[0_8px_30px_rgb(251,97,7,0.2)]"
        >
          {t.cta.book}
        </a>
      </div>
    </header>
  )
}

export default Header
