export default function PageHeader({ eyebrow, title, text }) {
  return <section className="page-header"><div className="page-header-grid" /><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{text && <p>{text}</p>}</div></section>
}
