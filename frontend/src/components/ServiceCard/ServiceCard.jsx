import Button from '../Button/Button.jsx'

function ServiceCard({ service, copy }) {
  return (
    <div className={service.cardClass}>
      {service.hasBadge ? <div className="absolute -top-4 right-8 bg-[#FB6107] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">{copy.badge}</div> : null}
      <div className={`${service.iconBackground} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
        <span className={`material-symbols-outlined ${service.iconText} text-3xl`} data-icon={service.icon}>
          {service.icon}
        </span>
      </div>
      <h3 className="text-headline-sm font-headline-sm text-text-dark-aux mb-4">{copy.title}</h3>
      <p className="text-body-md font-body-md text-on-surface-variant mb-6">{copy.description}</p>
      <ul className="space-y-3 mb-8 text-on-surface-variant font-body-md">
        {copy.features.map((item) => (
          <li className="flex items-center gap-2" key={item}>
            <span className={`material-symbols-outlined ${service.iconText} text-sm`} data-icon="check">
              check
            </span>{' '}
            {item}
          </li>
        ))}
      </ul>
      <Button className={`w-full py-3 rounded-[18px] font-button ${service.buttonClass}`}>{copy.buttonText}</Button>
    </div>
  )
}

export default ServiceCard
