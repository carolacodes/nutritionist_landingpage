import { useLanguage } from '../../context/useLanguage.js'

function Footer() {
  const { t } = useLanguage()
  const quickLinks = [t.nav[0], t.nav[1], t.nav[2], t.nav[5]]

  return (
    <footer className="bg-[#5C8001] text-white py-12 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-highlight-yellow text-3xl" data-icon="nutrition">
              nutrition
            </span>
            <span className="text-headline-sm font-bold">{t.brand}</span>
          </div>
          <p className="text-white/80 max-w-sm text-sm">{t.footer.description}</p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-highlight-yellow">{t.footer.quickLinksHeading}</h4>
          <ul className="space-y-2 text-sm text-white/80">
            {quickLinks.map(({ label, href }) => (
              <li key={href}><a className="hover:text-white transition-colors" href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-highlight-yellow">{t.footer.contactHeading}</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="flex items-center gap-2"><span className="material-symbols-outlined text-sm" data-icon="mail">mail</span> {t.footer.email}</li>
            <li className="flex items-center gap-2"><span className="material-symbols-outlined text-sm" data-icon="phone">phone</span> {t.footer.phone}</li>
            <li className="flex items-center gap-2 mt-4">
              <a className="hover:text-highlight-yellow transition-colors" href="#">{t.footer.social[0]}</a> ·{' '}
              <a className="hover:text-highlight-yellow transition-colors" href="#">{t.footer.social[1]}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>{t.footer.copyright}</p>
        <div className="flex gap-4">
          {t.footer.legal.map((label) => (
            <a className="hover:text-white transition-colors" href="#" key={label}>{label}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
