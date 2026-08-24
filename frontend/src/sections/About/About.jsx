import { useLanguage } from '../../context/useLanguage.js'

function About() {
  const { t } = useLanguage()

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap-mobile md:py-section-gap-desktop flex flex-col md:flex-row-reverse items-center gap-16 fade-in-up" id="sobre-mi">
      <div className="w-full md:w-1/2">
        <div className="relative">
          <div className="absolute inset-0 bg-highlight-yellow rounded-[32px] transform translate-x-4 translate-y-4 -z-10 opacity-30"></div>
          <img
            alt="Nutricionista trabajando en su escritorio con un plan de alimentación"
            className="w-full rounded-[32px] object-cover shadow-sm"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuR12AaOCDpCgqYy91ajjnx2fk3C_e5ftv6fQ17kGAyh36WLg7v0QjUAySvJF2GDK31-3Gp_j_onef5IHx9SxL_fQcwVdPAkf_Y_ysspJMLCcjpR9qVZ9dq_azecRJBTdEw3wprdkY70KEmNIsS2Uj676XLlPSzTwjG7U6bm356EH9RbLcuLUIy1CfES0B-snxj83kxXE6q3pAWBFJznm7Z-l6P9vMu27BgPD2hWhohQpKzbT9I8mcIDfu0wiSRz4hgg"
          />
        </div>
      </div>
      <div className="w-full md:w-1/2">
        <h2 className="text-headline-md font-headline-md text-text-dark-aux mb-6">{t.about.heading}</h2>
        <p className="text-body-md font-body-md text-on-surface-variant mb-4">
          {t.about.paragraphs[0]}
        </p>
        <p className="text-body-md font-body-md text-on-surface-variant mb-8">
          {t.about.paragraphs[1]}
        </p>
        <a className="inline-flex items-center gap-2 text-primary-container font-label-bold text-label-bold hover:underline" href="#como-trabajo">
          {t.about.link} <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
        </a>
      </div>
    </section>
  )
}

export default About
