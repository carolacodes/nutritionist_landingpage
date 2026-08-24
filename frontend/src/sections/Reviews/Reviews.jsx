import ReviewCard from '../../components/ReviewCard/ReviewCard.jsx'
import { useLanguage } from '../../context/useLanguage.js'
import { reviews } from '../../data/reviews.js'

function Reviews() {
  const { t } = useLanguage()

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap-mobile md:py-section-gap-desktop text-center fade-in-up" id="opiniones">
      <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-outline-variant/30">
        <span className="text-accent-warm flex text-lg">★★★★★</span>
        <span className="font-label-bold text-label-bold text-on-surface-variant">{t.reviews.rating}</span>
      </div>
      <h2 className="text-headline-md font-headline-md text-text-dark-aux mb-12">{t.reviews.heading}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        {reviews.map((review, index) => (
          <ReviewCard key={t.reviews.items[index].name} review={review} copy={t.reviews.items[index]} />
        ))}
      </div>
    </section>
  )
}

export default Reviews
