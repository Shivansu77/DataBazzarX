import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const DEMO_ACCOUNTS = [
  { label: 'Viewer', email: 'buyer@databazaar.test', password: 'password123' },
  { label: 'Contributor', email: 'seller@databazaar.test', password: 'password123' },
  { label: 'Admin', email: 'admin@databazaar.test', password: 'password123' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();

  const [form, setForm]         = useState({ email: '', password: '' });
  const [error, setError]       = useState('');
  const [isLoading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message
        ?? err.response?.data?.errors?.email?.[0]
        ?? 'Login failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card} className="glass-card animate-in">
        {/* Header */}
        <div style={styles.header}>
          <Link to="/" style={styles.logo}>⬡ DataBazzarX</Link>
          <h1 style={styles.title}>Welcome back</h1>
          <p style={styles.subtitle}>Sign in to view or contribute market price records</p>
        </div>

        {/* Error */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* Form */}
        <form id="login-form" onSubmit={handleSubmit} style={styles.form}>
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="form-input"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="form-input"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button
            id="login-submit"
            type="submit"
            className="btn btn-primary btn-full btn-lg"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account?{' '}
          <Link to="/register">Create one free →</Link>
        </p>

        <div className="info-card" style={{ marginTop: '-4px' }}>
          <h3 style={{ fontSize: '0.95rem' }}>Demo accounts</h3>
          <p style={{ margin: '6px 0 12px' }}>
            Fill the form instantly and explore viewer, contributor, or admin flows.
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.label}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setForm({ email: account.email, password: account.password })}
              >
                {account.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    position: 'relative',
    zIndex: 1,
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  header: { display: 'flex', flexDirection: 'column', gap: '8px' },
  logo: {
    fontFamily: 'Space Grotesk, sans-serif',
    fontWeight: 700,
    fontSize: '1.1rem',
    color: '#6c63ff',
    textDecoration: 'none',
    marginBottom: '8px',
  },
  title: { fontSize: '1.75rem', fontWeight: 700 },
  subtitle: { color: '#9899b3', fontSize: '0.9rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  footer: { textAlign: 'center', fontSize: '0.875rem', color: '#9899b3' },
};
