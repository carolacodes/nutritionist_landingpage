function FAQItem({ item }) {
  return (
    <details className="bg-white p-6 rounded-[24px] shadow-sm border border-outline-variant/30 group">
      <summary className="font-bold text-text-dark-aux cursor-pointer flex justify-between items-center list-none">
        {item.question}
        <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
      </summary>
      <p className="mt-4 text-on-surface-variant text-body-md">{item.answer}</p>
    </details>
  )
}

export default FAQItem
