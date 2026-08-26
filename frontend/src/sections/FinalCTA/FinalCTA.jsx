
import { useLanguage } from '../../context/useLanguage.js'
import { getWhatsAppUrl } from '../../utils/whatsapp.js'
import { whatsappConfig } from '../../config/whatsapp.js'

function FinalCTA() {
  const { t } = useLanguage()

  return (
    <section className="bg-highlight-yellow py-24 px-margin-mobile md:px-margin-desktop relative overflow-hidden text-center fade-in-up">
      <img
        alt="Hoja verde flotante"
        className="absolute top-10 left-10 w-24 object-contain float-animation z-0 opacity-50"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKpaDgIG0e4US-F2nmDufsOo50gy0ED2giIEmBiTYoB2f-gg0-p5otG67RZ6ZMhxT7T3-8pxTCIcodVtw4UuK7rmPWmZkPcX23H3ItyqfSBuXpf_Ur5Yx0JsiyRovv8XrDtjewIAvM2bF32n109U3njVbv1QH1Mth61lqgAIgHp6xdUEec4OQs2CHTRdvPARStSVud4lDNdXhQtoXqVmHt1KiHaP_F9ctAXXazsAcptW2D2vEOgqWigHRWx797acG3Jw"
        style={{ animationDelay: '0s' }}
      />
      <img
        alt="Fresas flotantes"
        className="absolute bottom-10 right-10 w-32 object-contain float-animation z-0 opacity-50"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAI9hsLxB_aS9eh3ZybQP2wnSXbr9XNn3kib5YQ3dahtlUHx8lR6G_bydh-sXosHfidN14WCAPSZXK1CqKi9PWm3eyfg3Z_QDpNPTsYt-3JUOSlsVDm58cS2cAc8wLXeNZiLgSugcEu3mYI2BYvBV_Z_6eTsIBDp2eb1Rf7-7fRBS36o01lwEdrHOC_GDb647x7cllxDFvzoYeAIAU9LJCqCcFShxDgNeV9Mxwa1fDGloqQ17VdSOIVQX0EqjCanBF8nw"
        style={{ animationDelay: '1.5s' }}
      />
      <div className="max-w-2xl mx-auto relative z-10">
        <h2 className="text-display-lg-mobile md:text-headline-md font-display-lg-mobile md:font-headline-md text-text-dark-aux mb-6">
          {t.finalCTA.heading}
        </h2>
        <p className="text-body-lg text-on-surface-variant mb-8">{t.finalCTA.description}</p>
        <a
          href={getWhatsAppUrl(whatsappConfig.messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FB6107] text-white px-8 py-4 rounded-[18px] font-button text-button hover:-translate-y-1 transition-transform shadow-[0_8px_30px_rgb(251,97,7,0.3)] inline-block"
        >
          {t.finalCTA.button}
        </a>
      </div>
    </section>
  )
}

export default FinalCTA
