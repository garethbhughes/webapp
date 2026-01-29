import { Link, useLocation } from 'react-router-dom'

export function Navigation() {
  const location = useLocation()

  return (
    <nav className="navigation">
      <div className="nav-brand">Webapp</div>
      <ul className="nav-links">
        <li>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/greeting" className={location.pathname === '/greeting' ? 'active' : ''}>
            Greeting
          </Link>
        </li>
      </ul>
    </nav>
  )
}
