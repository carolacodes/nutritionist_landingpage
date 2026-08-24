import Button from '../../components/Button/Button.jsx'
import { useLanguage } from '../../context/useLanguage.js'

function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative pt-section-gap-mobile md:pt-section-gap-desktop pb-margin-desktop px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-12" id="inicio">
      <div className="w-full md:w-1/2 z-10 fade-in-up">
        <div className="inline-flex max-w-full items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-outline-variant/30">
          <span className="text-accent-warm flex text-lg">★★★★★</span>
          <span className="font-label-bold text-[12px] sm:text-label-bold text-on-surface-variant truncate">{t.hero.rating}</span>
        </div>
        <h1 className="text-display-lg-mobile md:text-display-lg font-display-lg-mobile md:font-display-lg text-text-dark-aux mb-6 leading-tight">
          {t.hero.title}<span className="text-primary-container">{t.hero.titleHighlight}</span>
        </h1>
        <p className="text-body-lg font-body-lg text-on-surface-variant mb-8 max-w-xl">
          {t.hero.subtitle}
        </p>
        <div className="flex flex-wrap gap-4">
          <Button className="w-full sm:w-auto bg-[#FB6107] text-white px-8 py-4 rounded-[18px] font-button text-button hover:-translate-y-1 transition-transform shadow-[0_8px_30px_rgb(251,97,7,0.2)]">
            {t.cta.book}
          </Button>
          <Button className="w-full sm:w-auto bg-transparent border-2 border-primary-container text-primary-container px-8 py-4 rounded-[18px] font-button text-button hover:bg-primary-container hover:text-white transition-colors">
            {t.cta.services}
          </Button>
        </div>
      </div>
      <div className="w-full md:w-1/2 relative h-[500px] md:h-[600px] fade-in-up" style={{ transitionDelay: '0.2s' }}>
        <img
          alt="Nutricionista profesional sonriendo en su consultorio"
          className="w-full h-full object-cover rounded-[32px] shadow-lg relative z-10"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhUNdNbJb-rEOjEXXcyeF8YMA6cV1OCm4sI8SZWnSerrmJ6WGUoMmK_fD8u77hyAP6ZqwOgBg7HxljFETUCpjw5Ru7HsO-pTX6Y19egJkC0uaMZX77xff4JRzPrhCkxYUa90Mobzz3RN3rsCxwMhWBFx8deYXX-Kvj87roycnzFiNthL3NybVVBHee1qUPdhuF6lwB2UWk98QW1TbnM8EVP7ekvh9OHoG1wSZDVlThR9DRm8M61tPupsmOILJcBF9lng"
        />
        <img
          alt="Aguacate fresco cortado por la mitad"
          className="absolute -top-10 -left-10 w-32 h-32 object-contain float-animation z-20"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH5kf6B4q2bIol6JtM9HG7OFijYN8VjZyoxCs2X6hmFyHDn-td9djr3QjFlO-nmeWO12gXF7o1vGqJyhTd4MDRQuODkFn59ozkvI8IfaXIb2u80Mz0Iiu1fVmsFh-E2GCvg0kYAQ2vcKgXnDVI1RJvyxCoHq3mVJisChXZxyrzFgCHm4YBV0rbM0aAH5TpEV1a2zt4XIWz_EmFVTAB0AZtvIxADbNjT6X8-pqvW-_oY67M9Vwt8HKeVdeBm2toIguOxQ"
          style={{ animationDelay: '0s' }}
        />
        <img
          alt="Rodaja de toronja jugosa"
          className="absolute bottom-20 -right-12 w-40 h-40 object-contain float-animation z-20"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXkBvF7OU57RyD3iYGzEbnGtFcmxZP9LbW5EF83pcQTOJT7rRCBA7GNwaW8B8w1Gxjsuljs7Q-GHDuNWOiynkwa9XViAe4gV0WsuQP1pzVaSO42I-tDNZjrCOyLeTbl19KQBL4mqfLim_dZBsiAViUWcm9zON6gKQnqePQipQLa3gts0jkvGFyZugYadgvf1IOsCDdM9PjOhSfR-XFErSsPOS52O_C2NmJVN9oFKM0b43nQewOco4QROShe6cu9Z026A"
          style={{ animationDelay: '1s' }}
        />
        <img
          alt="Fresas frescas cayendo"
          className="absolute -bottom-8 left-10 w-24 h-24 object-contain float-animation z-20"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMIXvMjY8y9myF6r9cs-8TrE1ZM4AaRySOFLp9_ogaeGvXCjGuM8KJXveCjYwkSj4L6yfJHUPDe2VUM3QHDD6dhNqRkPBPqtoMtP01aJxaUPJebPUt9g59HfrnRx9D3eu2NHCOlrr7cYael248-bfwRTMGMZ5gUs9IxHcQhdmkOQrrNs3RqLbAti5I3L3ul7qPUEPxtAFp6hlIa-TFNeQQE3eayxXDhQmH7_j_mUZHYbptQdK-3qElrs3C-Y4OpKUR_A"
          style={{ animationDelay: '2s', filter: 'blur(2px)' }}
        />
      </div>
    </section>
  )
}

export default Hero
