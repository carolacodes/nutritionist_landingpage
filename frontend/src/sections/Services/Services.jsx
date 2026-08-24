import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx'
import { useLanguage } from '../../context/useLanguage.js'
import { services } from '../../data/services.js'

function Services() {
  const { t } = useLanguage()

  return (
    <section className="bg-surface-container-low py-section-gap-mobile md:py-section-gap-desktop px-margin-mobile md:px-margin-desktop fade-in-up" id="servicios">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-headline-md font-headline-md text-text-dark-aux mb-4">{t.services.heading}</h2>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto">{t.services.description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={t.services.items[index].title} service={service} copy={t.services.items[index]} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
