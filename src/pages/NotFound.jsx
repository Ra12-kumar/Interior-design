import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="section wrap prose">
      <h1>This page isn’t here</h1>
      <p>The address may have changed or been mistyped.</p>
      <p><Link className="button" to="/">Go to the home page</Link></p>
    </section>
  )
}
