function ReviewCard({ review, copy }) {
  return (
    <div className="bg-surface-container-low p-8 rounded-[32px] shadow-sm relative">
      <div className="text-accent-warm flex mb-4">★★★★★</div>
      <p className="text-body-md text-on-surface-variant mb-6 italic">{copy.text}</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center font-bold text-white">{review.initials}</div>
        <div>
          <h5 className="font-bold text-text-dark-aux">{copy.name}</h5>
          <span className="text-sm text-outline">{copy.date}</span>
        </div>
      </div>
    </div>
  )
}

export default ReviewCard
