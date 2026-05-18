import { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { getProductsCsvUrl } from '../api/products';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const CATEGORIES = [
  { name: 'Vegetables', icon: '🥬', blurb: 'Fresh produce prices from daily market observations' },
  { name: 'Grains', icon: '🌾', blurb: 'Staple food prices useful for household tracking' },
  { name: 'Fuel', icon: '⛽', blurb: 'Transport-related price points from public stations' },
  { name: 'Electronics', icon: '📱', blurb: 'Consumer device prices collected from retailers' },
  { name: 'Household', icon: '🧴', blurb: 'Common grocery and home-essentials price updates' },
];

const SORT_OPTIONS = [
  { value: 'market_date:desc', label: 'Latest entries' },
  { value: 'price:desc', label: 'Highest price first' },
  { value: 'price:asc', label: 'Lowest price first' },
  { value: 'title:asc', label: 'Product name A-Z' },
  { value: 'market_location:asc', label: 'Location A-Z' },
];

function readFilters(searchParams) {
  const [sortBy = 'market_date', sortDir = 'desc'] = (searchParams.get('sort') ?? 'market_date:desc').split(':');

  return {
    category: searchParams.get('category') ?? '',
    location: searchParams.get('location') ?? '',
    search: searchParams.get('search') ?? '',
    featured: searchParams.get('featured') === '1' ? 1 : '',
    per_page: 12,
    page: Number(searchParams.get('page') ?? 1),
    sort_by: sortBy,
    sort_dir: sortDir,
  };
}

export default function ProductsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramsKey = searchParams.toString();
  const currentFilters = readFilters(searchParams);
  const { products, meta, isLoading, error, replaceFilters } = useProducts(currentFilters);

  useEffect(() => {
    replaceFilters(readFilters(searchParams));
  }, [paramsKey, replaceFilters]);

  const activeCategory = currentFilters.category;
  const activeSort = searchParams.get('sort') ?? 'market_date:desc';
  const searchTerm = currentFilters.search;
  const featuredOnly = currentFilters.featured === 1;
  const featuredProducts = products.filter((product) => product.is_featured).slice(0, 3);
  const visibleLocations = new Set(products.map((product) => product.market_location)).size;
  const latestDate = products[0]?.market_date ? new Date(products[0].market_date).toLocaleDateString() : '—';
  const csvUrl = getProductsCsvUrl({
    category: currentFilters.category,
    search: currentFilters.search,
    location: currentFilters.location,
    featured: currentFilters.featured,
  });

  const updateQuery = (updates) => {
    const next = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === null || value === undefined || value === false) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });

    if (!Object.prototype.hasOwnProperty.call(updates, 'page')) {
      next.delete('page');
    }

    setSearchParams(next);
  };

  const handlePage = (page) => {
    updateQuery({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page">
      <section className="container hero-shell">
        <div className="hero-panel">
          <div className="hero-panel__content">
            <p className="section-subtitle">MARKET DATABANK</p>
            <h1 className="hero-title">Collect, store, and share daily market prices in one public platform</h1>
            <p className="section-copy">
              This website lets contributors add product prices with location and date, while other users explore the latest shared market data and download it for analysis.
            </p>

            <div className="hero-actions">
              <Link to="/products/new" className="btn btn-primary btn-lg">Add market data</Link>
              <a href={csvUrl} className="btn btn-secondary btn-lg">Download CSV</a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span>{meta?.total ?? '—'}</span>
                <small>records shared</small>
              </div>
              <div className="hero-stat">
                <span>{visibleLocations}</span>
                <small>locations visible</small>
              </div>
              <div className="hero-stat">
                <span>{latestDate}</span>
                <small>latest update</small>
              </div>
            </div>
          </div>

          <div className="hero-panel__card">
            <div className="info-card">
              <h3>Simple project meaning</h3>
              <p>A website where users upload market prices and everyone can see or use that data.</p>
            </div>
            <div className="info-card">
              <h3>MVC connection</h3>
              <p>Models store records, controllers manage the logic, and views show the prices on screen.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '48px' }}>
        <div className="section-heading">
          <div>
            <p className="section-subtitle">CATEGORIES</p>
            <h2 className="section-title">Browse market records by product type</h2>
          </div>
          <button
            className={`btn btn-sm ${featuredOnly ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => updateQuery({ featured: featuredOnly ? '' : 1 })}
          >
            {featuredOnly ? 'Showing highlighted records' : 'Show highlighted records'}
          </button>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((category) => (
            <button
              key={category.name}
              type="button"
              className={`category-card ${activeCategory === category.name ? 'is-active' : ''}`}
              onClick={() => updateQuery({ category: activeCategory === category.name ? '' : category.name })}
            >
              <span className="category-card__icon">{category.icon}</span>
              <span className="category-card__title">{category.name}</span>
              <span className="category-card__copy">{category.blurb}</span>
            </button>
          ))}
        </div>
      </section>

      {!searchTerm && !activeCategory && featuredProducts.length > 0 && !featuredOnly && (
        <section className="container" style={{ paddingBottom: '48px' }}>
          <div className="section-heading">
            <div>
              <p className="section-subtitle">HIGHLIGHTS</p>
              <h2 className="section-title">Important price records from the databank</h2>
            </div>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => navigate(`/products/${product.id}`)}
              />
            ))}
          </div>
        </section>
      )}

      <section className="container" style={{ paddingBottom: '72px' }}>
        <div className="section-heading">
          <div>
            <p className="section-subtitle">LIVE RECORDS</p>
            <h2 className="section-title">
              {searchTerm ? `Results for “${searchTerm}”` : activeCategory ? `${activeCategory} price records` : 'All shared market prices'}
            </h2>
            <p className="section-copy">
              Use the filters to compare product prices by category and location, then export the visible data as a CSV file.
            </p>
          </div>
        </div>

        <div className="filter-toolbar">
          <div className="filter-toolbar__pills">
            <button
              type="button"
              className={`filter-pill ${!activeCategory ? 'is-active' : ''}`}
              onClick={() => updateQuery({ category: '' })}
            >
              All categories
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.name}
                type="button"
                className={`filter-pill ${activeCategory === category.name ? 'is-active' : ''}`}
                onClick={() => updateQuery({ category: activeCategory === category.name ? '' : category.name })}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="filter-toolbar__controls">
            <select className="form-input" value={activeSort} onChange={(event) => updateQuery({ sort: event.target.value })}>
              {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
            <a href={csvUrl} className="btn btn-secondary btn-sm">Export CSV</a>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSearchParams({})}>
              Clear filters
            </button>
          </div>
        </div>

        {error && <div className="alert alert-error" style={{ marginBottom: '24px' }}>{error}</div>}

        {isLoading ? (
          <Loader size={48} style={{ height: '320px' }} />
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">⌕</div>
            <h3>No market records matched those filters</h3>
            <p>Try a different product name, clear the category filter, or search by city.</p>
            <button className="btn btn-primary" onClick={() => setSearchParams({})}>Reset databank view</button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => navigate(`/products/${product.id}`)}
                />
              ))}
            </div>

            <div className="glass-card" style={{ marginTop: '28px', overflow: 'hidden' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {products.slice(0, 6).map((product) => (
                    <tr key={`table-${product.id}`} onClick={() => navigate(`/products/${product.id}`)} style={{ cursor: 'pointer' }}>
                      <td>{product.title}</td>
                      <td>{product.currency} {Number(product.price).toFixed(2)} / {product.unit}</td>
                      <td>{product.market_location}</td>
                      <td>{product.market_date ? new Date(product.market_date).toLocaleDateString() : '—'}</td>
                      <td>{product.source_name || 'Community source'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {meta?.last_page > 1 && (
              <div className="pagination-bar">
                <button
                  className="btn btn-secondary btn-sm"
                  disabled={meta.current_page === 1}
                  onClick={() => handlePage(meta.current_page - 1)}
                >
                  Previous
                </button>

                <span className="pagination-bar__status">
                  Page {meta.current_page} of {meta.last_page}
                </span>

                <button
                  className="btn btn-secondary btn-sm"
                  disabled={meta.current_page === meta.last_page}
                  onClick={() => handlePage(meta.current_page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
