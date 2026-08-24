import { useLanguage } from '../../context/useLanguage.js'

function TrustStrip() {
  const { t } = useLanguage()
  const items = [
    ['school', t.trustStrip[0]],
    ['science', t.trustStrip[1]],
    ['forum', t.trustStrip[2]],
    ['restaurant', t.trustStrip[3]],
  ]

  return (
    <section className="bg-surface-container py-8 px-margin-mobile md:px-margin-desktop mb-section-gap-desktop fade-in-up">
      <div className="max-w-container-max mx-auto flex flex-wrap justify-around items-center gap-6 text-on-surface-variant font-label-bold text-label-bold">
        {items.map(([icon, text]) => (
          <div className="flex items-center gap-3" key={text}>
            <span className="material-symbols-outlined text-primary-container" data-icon={icon}>
              {icon}
            </span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TrustStrip
