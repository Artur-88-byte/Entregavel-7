export default function Card({ title, description, eyebrow, children, className = '' }) {
  return <article className={`surface p-6 ${className}`}>
    {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-brand-600 dark:text-brand-400">{eyebrow}</p>}
    {title && <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>}
    {description && <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{description}</p>}
    {children}
  </article>
}