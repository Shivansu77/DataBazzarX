import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const NAV_LINKS = [
  { label: 'All Records', to: '/products' },
  { label: 'Vegetables', to: '/products?category=Vegetables' },
  { label: 'Grains', to: '/products?category=Grains' },
  { label: 'Fuel', to: '/products?category=Fuel' },
  { label: 'Electronics', to: '/products?category=Electronics' },
];

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState('');

  useEffect(() => {
    const nextSearch = new URLSearchParams(location.search).get('search') ?? '';
    setSearch(nextSearch);
  }, [location.search]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const nextQuery = search.trim();
    navigate(nextQuery ? `/products?search=${encodeURIComponent(nextQuery)}` : '/products');
  };

  const canContribute = user?.role === 'seller' || user?.role === 'admin';

  return (
    <header className="site-header">
      <div className="site-header__topbar">
        <div className="container site-header__topbar-content">
          <span>Market Databank Generation & Sharing Platform for public price records</span>
          <span>Collect, store, and share daily market prices from different locations.</span>
        </div>
      </div>

      <div className="container site-header__main">
        <Link to="/products" className="site-brand">
          <span className="site-brand__mark">⬡</span>
          <span>DataBazzarX</span>
        </Link>

        <form onSubmit={handleSearch} className="site-search">
          <input
            type="text"
            placeholder="Search product name, category, or market location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="site-header__actions">
          <Link to="/dashboard" className="site-header__text-link">Dashboard</Link>
          {canContribute && <Link to="/products/new" className="btn btn-primary btn-sm">Add market data</Link>}
          {!canContribute && !isAuthenticated && <Link to="/register" className="btn btn-primary btn-sm">Join free</Link>}

          {isAuthenticated ? (
            <div className="site-header__account">
              <Link to="/dashboard" className="site-header__text-link">
                {user?.name?.split(' ')[0] ?? 'Account'}
              </Link>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="site-header__text-link">Sign in</Link>
          )}
        </div>
      </div>

      <nav className="site-nav">
        <div className="container site-nav__links">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => {
                const isMarketplaceQuery = link.to.startsWith('/products?') && location.pathname === '/products' && location.search === link.to.replace('/products', '');
                return isActive || isMarketplaceQuery ? 'site-nav__link is-active' : 'site-nav__link';
              }}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
