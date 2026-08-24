import FAQItem from '../../components/FAQItem/FAQItem.jsx'
import { useLanguage } from '../../context/useLanguage.js'
import { faqs } from '../../data/faq.js'

function FAQ() {
  const { t } = useLanguage()

  return (
    <section className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-section-gap-mobile md:py-section-gap-desktop fade-in-up" id="faq">
      <div className="text-center mb-12">
        <h2 className="text-headline-md font-headline-md text-text-dark-aux mb-4">{t.faq.heading}</h2>
      </div>
      <div className="space-y-4">
        {faqs.map((index) => (
          <FAQItem item={t.faq.items[index]} key={t.faq.items[index].question} />
        ))}
      </div>
    </section>
  )
}

export default FAQ
