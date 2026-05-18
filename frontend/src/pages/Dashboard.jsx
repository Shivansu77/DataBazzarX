import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getProducts } from '../api/products';
import Loader from '../components/Loader';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [latestRecords, setLatestRecords] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [allRes, ownRes] = await Promise.all([
          getProducts({ per_page: 24, sort_by: 'market_date', sort_dir: 'desc' }),
          user?.role === 'seller' || user?.role === 'admin'
            ? getProducts({ seller_id: user.id, per_page: 24, sort_by: 'market_date', sort_dir: 'desc' })
            : Promise.resolve(null),
        ]);

        const allRecords = allRes.data?.data ?? [];
        const ownRecords = ownRes?.data?.data ?? [];

        setLatestRecords(allRecords.slice(0, 5));
        setStats({
          totalRecords: allRes.data?.meta?.total ?? 0,
          myContributions: ownRes?.data?.meta?.total ?? 0,
          locationsCovered: new Set(allRecords.map((record) => record.market_location)).size,
          latestUpdate: allRecords[0]?.market_date ? new Date(allRecords[0].market_date).toLocaleDateString() : '—',
          featuredCount: allRecords.filter((record) => record.is_featured).length,
          ownLatest: ownRecords[0]?.market_date ? new Date(ownRecords[0].market_date).toLocaleDateString() : '—',
        });
      } catch {
        setStats({
          totalRecords: 0,
          myContributions: 0,
          locationsCovered: 0,
          latestUpdate: '—',
          featuredCount: 0,
          ownLatest: '—',
        });
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, [user]);

  if (isLoading) return <Loader size={48} style={{ height: '60vh' }} />;

  const roleLabel = {
    admin: 'admin',
    seller: 'contributor',
    buyer: 'viewer',
  };

  return (
    <div className="page">
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div className="glass-card animate-in" style={styles.banner}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Welcome back, {user?.name?.split(' ')[0]}</h1>
              <span className="badge badge-primary">{roleLabel[user?.role] ?? 'member'}</span>
            </div>
            <p style={{ color: 'var(--text-body)', margin: 0 }}>{user?.email}</p>
          </div>
          <div style={styles.avatarCircle}>
            {user?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
        </div>

        <div style={styles.statsGrid}>
          <div className="glass-card stat-card animate-in">
            <div className="stat-card__icon">📊</div>
            <div className="stat-card__value">{stats?.totalRecords}</div>
            <div className="stat-card__label">Total Records</div>
          </div>
          <div className="glass-card stat-card animate-in">
            <div className="stat-card__icon">📍</div>
            <div className="stat-card__value">{stats?.locationsCovered}</div>
            <div className="stat-card__label">Locations Covered</div>
          </div>
          {(user?.role === 'seller' || user?.role === 'admin') && (
            <div className="glass-card stat-card animate-in">
              <div className="stat-card__icon">📝</div>
              <div className="stat-card__value">{stats?.myContributions}</div>
              <div className="stat-card__label">My Contributions</div>
            </div>
          )}
          <div className="glass-card stat-card animate-in">
            <div className="stat-card__icon">⭐</div>
            <div className="stat-card__value">{stats?.featuredCount}</div>
            <div className="stat-card__label">Highlighted Records</div>
          </div>
        </div>

        <div className="glass-card animate-in" style={styles.actionsCard}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Quick Actions</h2>
          <div style={styles.actionsGrid}>
            <Link to="/products" className="btn btn-secondary">Browse databank</Link>
            {(user?.role === 'seller' || user?.role === 'admin') && (
              <Link to="/products/new" className="btn btn-primary">Add market record</Link>
            )}
            <a href="/api/v1/products/export/csv" className="btn btn-ghost">Download CSV export</a>
          </div>
        </div>

        <div className="split-layout split-layout--compact">
          <div className="surface-panel">
            <p className="section-subtitle">OVERVIEW</p>
            <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Your databank workspace</h2>
            <p className="section-copy">
              {user?.role === 'seller' || user?.role === 'admin'
                ? `You are helping build the databank. Your latest contribution date is ${stats?.ownLatest}.`
                : `You can review public market records, compare locations, and export the shared data. Latest platform update: ${stats?.latestUpdate}.`}
            </p>
          </div>

          <div className="surface-panel surface-panel--accent">
            <p className="section-subtitle">LATEST RECORDS</p>
            <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Recent shared prices</h2>
            <div className="stack-md">
              {latestRecords.map((record) => (
                <Link key={record.id} to={`/products/${record.id}`} className="info-card">
                  <h3>{record.title} • {record.currency} {Number(record.price).toFixed(2)} / {record.unit}</h3>
                  <p>{record.market_location} • {record.market_date ? new Date(record.market_date).toLocaleDateString() : '—'}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  banner: {
    padding: '32px',
    marginBottom: '28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '1.4rem',
    color: '#fff',
    flexShrink: 0,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '28px',
  },
  actionsCard: { padding: '28px' },
  actionsGrid: { display: 'flex', flexWrap: 'wrap', gap: '12px' },
};
