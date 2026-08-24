import { useLanguage } from '../../context/useLanguage.js'
import { processSteps } from '../../data/processSteps.js'

function Process() {
  const { t } = useLanguage()

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap-mobile md:py-section-gap-desktop fade-in-up" id="como-trabajo">
      <div className="text-center mb-16">
        <h2 className="text-headline-md font-headline-md text-text-dark-aux mb-4">{t.process.heading}</h2>
        <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto">{t.process.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        {processSteps.map((step, index) => (
          <div className={`text-center relative${step.hasLine ? ' step-line' : ''}`} key={step.number}>
            <div className={`w-12 h-12 ${step.circleClass} mx-auto mb-6 z-10 relative shadow-sm`}>{step.number}</div>
            <h4 className="font-headline-sm text-xl text-text-dark-aux mb-3">{t.process.steps[index].title}</h4>
            <p className="text-body-md text-on-surface-variant">{t.process.steps[index].text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Process
