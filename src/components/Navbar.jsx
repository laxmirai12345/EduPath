import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Icon from './Icon.jsx';

const links = [
  ['Home', '/'],
  ['Career Explorer', '/careers'],
  ['Resources', '/resources'],
  ['AI Guidance', '/assistant'],
  ['Personal Guidance', '/guidance'],
  ['Roadmap', '/roadmap'],
  ['Career Simulator', '/simulator'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label="EduPath home" onClick={() => setOpen(false)}>
          <img src="/edupath-logo.svg" alt="EduPath" />
        </Link>
        <button className="icon-button mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <div className="nav-actions">
            {user ? (
              <>
                <Link className="nav-avatar" to="/profile" title="Open student profile" aria-label="Open student profile" onClick={() => setOpen(false)}>{user.name?.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'AM'}</Link>
                <Link className="button button-primary nav-dashboard" to="/dashboard" onClick={() => setOpen(false)}>My dashboard</Link>
                <button className="button button-quiet" onClick={signOut}><Icon name="logout" size={17} /> Log out</button>
              </>
            ) : (
              <>
                <Link className="button button-quiet" to="/login" onClick={() => setOpen(false)}>Log in</Link>
                <Link className="button button-primary" to="/register" onClick={() => setOpen(false)}>Get started <Icon name="arrow" size={17} /></Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
