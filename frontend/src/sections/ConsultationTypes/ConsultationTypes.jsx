import { useLanguage } from '../../context/useLanguage.js'

function ConsultationTypes() {
  const { t } = useLanguage()

  return (
    <section className="bg-surface-container-low py-section-gap-mobile md:py-section-gap-desktop px-margin-mobile md:px-margin-desktop fade-in-up">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2 order-2 md:order-1">
          <h2 className="text-headline-md font-headline-md text-text-dark-aux mb-6">{t.consultationTypes.heading}</h2>
          <p className="text-body-md text-on-surface-variant mb-8">{t.consultationTypes.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-[24px] shadow-sm border border-outline-variant/30">
              <span className="material-symbols-outlined text-[#FB6107] text-3xl mb-4" data-icon="videocam">
                videocam
              </span>
              <h4 className="font-bold text-text-dark-aux mb-2">{t.consultationTypes.types[0].title}</h4>
              <p className="text-sm text-on-surface-variant">{t.consultationTypes.types[0].text}</p>
            </div>
            <div className="bg-white p-6 rounded-[24px] shadow-sm border border-outline-variant/30">
              <span className="material-symbols-outlined text-[#7CB518] text-3xl mb-4" data-icon="location_on">
                location_on
              </span>
              <h4 className="font-bold text-text-dark-aux mb-2">{t.consultationTypes.types[1].title}</h4>
              <p className="text-sm text-on-surface-variant">{t.consultationTypes.types[1].text}</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 order-1 md:order-2">
          <img
            alt="Nutricionista en videollamada online"
            className="w-full rounded-[32px] object-cover shadow-lg h-[400px]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzGXQYoGQaLm21jT5iY68krfMNbpVXMuLz3F74dwDtbg-TsviPAZ87n8CITLjY08s_W8AqeaGwEqZDk50_ssCgod_aQehbIYc772QoibCXmpPebEmr62YYwnYHElcrDZLJkOiWjVfjNCn0ILZJZoJdixYiArdhNb3zO68L-LHESkdoNLjcOqreLusKaq6rAAGLbpnLyGTSX3iP0ZIt1QuVToaUD-rTLHh-DVP74s7FKLVuxu28Njdst23j8n3Frs3Prw"
          />
        </div>
      </div>
    </section>
  )
}

export default ConsultationTypes
