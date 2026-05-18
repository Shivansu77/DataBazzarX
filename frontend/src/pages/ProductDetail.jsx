import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getProduct, getProductsCsvUrl } from '../api/products';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProduct(id)
      .then(({ data }) => setProduct(data.product))
      .catch(() => setError('Market record not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (isLoading) return <Loader size={48} style={{ height: '80vh' }} />;
  if (!product) return <div className="page container" style={{ paddingTop: '80px', textAlign: 'center' }}>{error || 'Market record not found.'}</div>;

  const relatedCsvUrl = getProductsCsvUrl({ search: product.title });
  const canContribute = user?.role === 'seller' || user?.role === 'admin';

  return (
    <div className="page">
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <button className="btn btn-ghost btn-sm" style={{ marginBottom: '24px' }} onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div style={styles.layout}>
          <div>
            <div className="glass-card animate-in" style={styles.mainCard}>
              <div style={styles.thumbnail}>
                <span style={{ fontSize: '4rem' }}>📊</span>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="badge badge-primary">{product.category}</span>
                <span className="badge badge-muted">{product.market_location}</span>
                {product.is_featured && <span className="badge badge-warning">Highlighted</span>}
              </div>

              <h1 style={{ fontSize: '1.9rem', margin: 0 }}>{product.title}</h1>
              <p style={{ color: 'var(--text-body)', lineHeight: 1.7, margin: 0 }}>{product.description}</p>

              {product.tags?.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.tags.map((tag) => (
                    <span key={tag} className="badge badge-muted">{tag}</span>
                  ))}
                </div>
              )}

              <div style={styles.metaGrid}>
                <div style={styles.metaItem}>
                  <span style={styles.metaKey}>Price</span>
                  <span>{product.currency} {Number(product.price).toFixed(2)} / {product.unit}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaKey}>Location</span>
                  <span>{product.market_location}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaKey}>Date</span>
                  <span>{product.market_date ? new Date(product.market_date).toLocaleDateString() : '—'}</span>
                </div>
                <div style={styles.metaItem}>
                  <span style={styles.metaKey}>Source</span>
                  <span>{product.source_name || 'Community source'}</span>
                </div>
              </div>
            </div>
          </div>

          <aside>
            <div className="glass-card animate-in" style={styles.sideCard}>
              <div style={styles.priceDisplay}>
                <span style={{ color: 'var(--color-primary)', fontWeight: 800, fontSize: '2rem' }}>
                  {product.currency} {Number(product.price).toFixed(2)}
                </span>
                <div style={{ color: 'var(--text-muted)', marginTop: '4px' }}>per {product.unit}</div>
              </div>

              <a href={relatedCsvUrl} className="btn btn-primary btn-full btn-lg">
                Download related CSV
              </a>

              <a href={`/api/v1/products/${product.id}`} className="btn btn-secondary btn-full" target="_blank" rel="noreferrer">
                Open JSON API
              </a>

              {canContribute && (
                <Link to="/products/new" className="btn btn-ghost btn-full">
                  Add another market entry
                </Link>
              )}

              <div style={styles.sellerInfo}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Shared by</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-body)' }}>
                  {product.seller?.name ?? 'Verified contributor'}
                </span>
              </div>

              <div className="info-card" style={{ marginTop: '8px' }}>
                <h3 style={{ fontSize: '0.95rem' }}>Platform purpose</h3>
                <p style={{ marginTop: '6px' }}>
                  This record is part of a public databank meant to help users track price changes across products and locations.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'start' },
  mainCard: { padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' },
  thumbnail: { width: '100%', aspectRatio: '16/9', borderRadius: '12px', background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  metaGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px' },
  metaItem: { background: 'rgba(255,255,255,0.7)', borderRadius: '10px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '4px' },
  metaKey: { fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 },
  sideCard: { padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '80px' },
  priceDisplay: { textAlign: 'center' },
  sellerInfo: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.06)' },
};
