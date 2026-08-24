import { useLanguage } from '../../context/useLanguage.js'

function ConsultationIncludes() {
  const { t } = useLanguage()
  const benefits = [
    ['menu_book', t.consultationIncludes.benefits[0].title, t.consultationIncludes.benefits[0].text],
    ['shopping_basket', t.consultationIncludes.benefits[1].title, t.consultationIncludes.benefits[1].text],
    ['restaurant_menu', t.consultationIncludes.benefits[2].title, t.consultationIncludes.benefits[2].text],
  ]

  return (
    <section className="bg-surface-container py-section-gap-mobile md:py-section-gap-desktop px-margin-mobile md:px-margin-desktop fade-in-up">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <img
            alt="Plato saludable y equilibrado"
            className="w-full rounded-[32px] object-cover shadow-lg"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXs0s3ULIWxSNZkNUwtmHcQFgA8k98r7IQcLw40dFxUotEzoD4Y4FYS1y0Xc0GJopx0NFrDDwE3hDr33WtRNXLPNsbW0C-bT9L4fuAzHdMjzxWZeYlfJDZuDnkPfk4M7mpjN083Z3eXUZ-VUDfLInTmV5PKXj8f5qsEevhP3e6E2Ths1gdBOHPCG6Y4-bCaqx_Xpse1KOr4TiMjuFks3oQZl9G02v2MQIi5XRKlBu85U_KnSw-OT8MmJSwjgOXKexWxw"
          />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-headline-md font-headline-md text-text-dark-aux mb-6">{t.consultationIncludes.heading}</h2>
          <p className="text-body-md text-on-surface-variant mb-8">{t.consultationIncludes.description}</p>
          <ul className="space-y-6">
            {benefits.map(([icon, title, text]) => (
              <li className="flex gap-4" key={title}>
                <div className="bg-white p-2 rounded-full h-fit shadow-sm">
                  <span className="material-symbols-outlined text-primary-container" data-icon={icon}>
                    {icon}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-text-dark-aux mb-1">{title}</h4>
                  <p className="text-body-md text-on-surface-variant">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ConsultationIncludes
