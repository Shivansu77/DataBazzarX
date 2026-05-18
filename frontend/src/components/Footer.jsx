import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  { label: 'Latest Records', to: '/products' },
  { label: 'Contributor Dashboard', to: '/dashboard' },
  { label: 'Add Market Data', to: '/products/new' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <Link to="/products" className="site-footer__brand">DataBazzarX</Link>
          <p className="site-footer__copy">
            Market Databank Generation & Sharing Platform:
            a web-based system where users upload market prices and everyone can explore, compare, and download the shared data.
          </p>
        </div>

        <div>
          <h3 className="site-footer__heading">Explore</h3>
          <div className="site-footer__links">
            {FOOTER_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="site-footer__heading">Share Data</h3>
          <p className="site-footer__copy">
            <a href="/api/v1/products/export/csv">Download public CSV export</a>
          </p>
          <p className="site-footer__copy">
            Useful for simple price tracking, comparisons, and market analysis.
          </p>
        </div>

        <div>
          <h3 className="site-footer__heading">Demo Access</h3>
          <p className="site-footer__copy">
            Viewer: <code>buyer@databazaar.test</code><br />
            Contributor: <code>seller@databazaar.test</code><br />
            Admin: <code>admin@databazaar.test</code>
          </p>
          <p className="site-footer__copy">Password for all demo users: <code>password123</code></p>
        </div>
      </div>
    </footer>
  );
}
