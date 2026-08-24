import { useLanguage } from '../../context/useLanguage.js'

function Philosophy() {
  const { t } = useLanguage()

  return (
    <section className="bg-[#5C8001] py-24 px-margin-mobile md:px-margin-desktop relative overflow-hidden fade-in-up">
      <div className="absolute -right-20 -bottom-20 opacity-50 float-animation w-96 h-96">
        <img
          alt="Toronja flotante"
          className="w-full h-full object-contain"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDSwlzYVc6trhBhAqblfDPlXumrCeiGFod7u0MJcR4oIG9r60FaExlNSpZRVuY_7BwL56XJK-g_1KFszLKqBHRLzXmgkcBEIONGd1mM2BRVWP8DsRclW3nqptF5uR3_irZ8Y9MR-gyKlHG2J0CKCs5FNVIIRJcr5qGfghloHZiOUvkAHffHQRErlZfVJz07ti1ocyw4-sNying3xuLrCzUIwe73TvFTQNJnQB0pQGsB_eq4yp1N7mIHRkkxAt4_D2kGA"
        />
      </div>
      <div className="max-w-3xl mx-auto text-center relative z-10 text-white">
        <span className="material-symbols-outlined text-highlight-yellow text-5xl mb-6 block" data-icon="format_quote">
          format_quote
        </span>
        <h2 className="text-display-lg-mobile md:text-headline-md font-display-lg-mobile md:font-headline-md mb-6 leading-tight">
          {t.philosophy.quote}
        </h2>
        <p className="text-xl font-body-lg text-white/80">{t.philosophy.attribution}</p>
      </div>
    </section>
  )
}

export default Philosophy
