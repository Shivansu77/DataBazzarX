import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '', role: 'buyer',
  });
  const [error, setError]       = useState('');
  const [isLoading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.password_confirmation) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      const errors = err.response?.data?.errors;
      const msg = errors
        ? Object.values(errors).flat().join(' ')
        : err.response?.data?.message ?? 'Registration failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card} className="glass-card animate-in">
        <div style={styles.header}>
          <Link to="/" style={styles.logo}>⬡ DataBazzarX</Link>
          <h1 style={styles.title}>Create your account</h1>
          <p style={styles.subtitle}>Join the market databank as a viewer or contributor</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form id="register-form" onSubmit={handleSubmit} style={styles.form}>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-name">Full name</label>
            <input id="reg-name" name="name" type="text" required
              className="form-input" placeholder="John Doe"
              value={form.name} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">Email address</label>
            <input id="reg-email" name="email" type="email" required
              className="form-input" placeholder="you@example.com"
              value={form.email} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-role">I want to</label>
            <select id="reg-role" name="role" className="form-input"
              value={form.role} onChange={handleChange}>
              <option value="buyer">View market data</option>
              <option value="seller">Contribute market data</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">Password</label>
            <input id="reg-password" name="password" type="password" required
              className="form-input" placeholder="Min. 8 characters"
              value={form.password} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-confirm">Confirm password</label>
            <input id="reg-confirm" name="password_confirmation" type="password" required
              className="form-input" placeholder="Repeat your password"
              value={form.password_confirmation} onChange={handleChange} />
          </div>

          <button id="register-submit" type="submit"
            className="btn btn-primary btn-full btn-lg" disabled={isLoading}>
            {isLoading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account? <Link to="/login">Sign in →</Link>
        </p>

        <div className="info-card" style={{ marginTop: '-4px' }}>
          <h3 style={{ fontSize: '0.95rem' }}>Need a quick walkthrough instead?</h3>
          <p style={{ marginTop: '6px' }}>
            Use the seeded demo logins from the sign-in page if you want to inspect the fully working viewer, contributor, and admin flows immediately.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', padding: '24px', position: 'relative', zIndex: 1,
  },
  card: { width: '100%', maxWidth: '440px', padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px' },
  header: { display: 'flex', flexDirection: 'column', gap: '8px' },
  logo: { fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#6c63ff', textDecoration: 'none', marginBottom: '8px' },
  title: { fontSize: '1.75rem', fontWeight: 700 },
  subtitle: { color: '#9899b3', fontSize: '0.9rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  footer: { textAlign: 'center', fontSize: '0.875rem', color: '#9899b3' },
};
