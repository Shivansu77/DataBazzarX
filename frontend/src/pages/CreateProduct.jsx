import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createProduct } from '../api/products';
import { useAuth } from '../hooks/useAuth';

const CATEGORY_OPTIONS = ['Vegetables', 'Grains', 'Fuel', 'Electronics', 'Household'];
const UNIT_OPTIONS = ['kg', 'litre', 'piece', 'packet', 'dozen'];

const INITIAL_FORM = {
  title: '',
  category: 'Vegetables',
  market_location: '',
  market_date: new Date().toISOString().slice(0, 10),
  unit: 'kg',
  source_name: '',
  description: '',
  tags: '',
  price: '',
  currency: 'INR',
  is_featured: false,
};

export default function CreateProductPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [isSaving, setSaving] = useState(false);

  const canContribute = user?.role === 'seller' || user?.role === 'admin';

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        format: 'csv',
        tags: form.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
      };

      const { data } = await createProduct(payload);
      navigate(`/products/${data.product.id}`);
    } catch (requestError) {
      const validationErrors = requestError.response?.data?.errors;
      setError(
        validationErrors
          ? Object.values(validationErrors).flat().join(' ')
          : requestError.response?.data?.message ?? 'Could not save this market record.',
      );
    } finally {
      setSaving(false);
    }
  };

  if (!canContribute) {
    return (
      <div className="page">
        <div className="container" style={{ paddingTop: '48px', paddingBottom: '80px' }}>
          <div className="surface-panel" style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
            <p className="section-subtitle">CONTRIBUTOR ACCESS</p>
            <h1 className="section-title" style={{ marginBottom: '12px' }}>Adding market data is available for contributor accounts</h1>
            <p className="section-copy" style={{ margin: '0 auto 24px', maxWidth: '560px' }}>
              Use the contributor demo account or register as someone who wants to share market prices with the public databank.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/login" className="btn btn-primary">Use contributor demo</Link>
              <Link to="/products" className="btn btn-secondary">Browse records</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '72px' }}>
        <div className="split-layout">
          <section className="surface-panel">
            <p className="section-subtitle">ADD DATA</p>
            <h1 className="section-title">Share a market price record</h1>
            <p className="section-copy" style={{ marginBottom: '24px' }}>
              Enter the product name, price, market location, and date. The platform will store it so others can view and use the data.
            </p>

            {error && <div className="alert alert-error" style={{ marginBottom: '18px' }}>{error}</div>}

            <form onSubmit={handleSubmit} className="stack-lg">
              <div className="form-group">
                <label className="form-label" htmlFor="title">Product name</label>
                <input id="title" name="title" className="form-input" value={form.title} onChange={handleChange} placeholder="Tomato" required />
              </div>

              <div className="split-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="category">Category</label>
                  <select id="category" name="category" className="form-input" value={form.category} onChange={handleChange}>
                    {CATEGORY_OPTIONS.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="market_location">Location</label>
                  <input id="market_location" name="market_location" className="form-input" value={form.market_location} onChange={handleChange} placeholder="Jaipur" required />
                </div>
              </div>

              <div className="split-fields split-fields--three">
                <div className="form-group">
                  <label className="form-label" htmlFor="price">Price</label>
                  <input id="price" name="price" type="number" min="0" step="0.01" className="form-input" value={form.price} onChange={handleChange} placeholder="40" required />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="unit">Unit</label>
                  <select id="unit" name="unit" className="form-input" value={form.unit} onChange={handleChange}>
                    {UNIT_OPTIONS.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="market_date">Date</label>
                  <input id="market_date" name="market_date" type="date" className="form-input" value={form.market_date} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="source_name">Source / Market name</label>
                <input id="source_name" name="source_name" className="form-input" value={form.source_name} onChange={handleChange} placeholder="Muhana Mandi" />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="description">Notes</label>
                <textarea id="description" name="description" className="form-input form-textarea" value={form.description} onChange={handleChange} placeholder="Fresh wholesale tomato price observed in the morning market." required />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="tags">Tags</label>
                <input id="tags" name="tags" className="form-input" value={form.tags} onChange={handleChange} placeholder="fresh, daily, wholesale" />
              </div>

              <label className="toggle-row">
                <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange} />
                <span>Highlight this entry on the homepage</span>
              </label>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                  {isSaving ? 'Saving…' : 'Share market record'}
                </button>
                <Link to="/dashboard" className="btn btn-secondary">Cancel</Link>
              </div>
            </form>
          </section>

          <aside className="surface-panel surface-panel--accent">
            <p className="section-subtitle">FLOW</p>
            <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '14px' }}>How the platform works</h2>
            <div className="stack-md">
              <div className="info-card">
                <h3>1. Add data</h3>
                <p>Users submit product name, price, location, and date through this form.</p>
              </div>
              <div className="info-card">
                <h3>2. Store data</h3>
                <p>Laravel saves the record to the backend so it becomes part of the shared market databank.</p>
              </div>
              <div className="info-card">
                <h3>3. Show and share data</h3>
                <p>Other users can browse the record on the site or download the public CSV export.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
