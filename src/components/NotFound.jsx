import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">Page not found</p>
        <h1>The page you requested is unavailable.</h1>
        <p>Use the navigation or return to the homepage.</p>
        <Link className="button" to="/">Go to homepage</Link>
      </div>
    </section>
  )
}
