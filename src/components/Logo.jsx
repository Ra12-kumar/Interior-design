import { Link } from 'react-router'
import { site } from '../content/site.js'

export default function Logo() {
  return (
    <Link to="/" className="logo">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 22V2h18v20M3 14h11" />
      </svg>
      <span>
        <b>{site.name}</b>
        <small>{site.descriptor}</small>
      </span>
    </Link>
  )
}
