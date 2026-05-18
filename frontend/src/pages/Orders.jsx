import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrders, updateOrderStatus } from '../api/orders';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';

const STATUS_COLORS = {
  pending:   { bg: 'rgba(255,209,102,0.1)', color: '#ffd166' },
  completed: { bg: 'rgba(6,214,160,0.1)',   color: '#06d6a0' },
  cancelled: { bg: 'rgba(255,77,109,0.1)',  color: '#ff4d6d' },
  refunded:  { bg: 'rgba(255,255,255,0.05)',color: '#9899b3' },
};

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders]     = useState([]);
  const [meta, setMeta]         = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError]       = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const loadOrders = async (status = '') => {
    setLoading(true); setError('');
    try {
      const { data } = await getOrders(status ? { status } : {});
      setOrders(data.data);
      setMeta(data.meta);
    } catch {
      setError('Failed to load orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadOrders(statusFilter); }, [statusFilter]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      loadOrders(statusFilter);
    } catch {
      setError('Failed to update order status.');
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ marginBottom: '8px' }}>
            {user?.role === 'seller' ? 'Sales Orders' : user?.role === 'admin' ? 'All Marketplace Orders' : 'My Orders'}
          </h1>
          <p style={{ color: '#9899b3' }}>
            {meta?.total ?? '…'} total {user?.role === 'buyer' ? 'purchases' : 'records'}
          </p>
        </div>

        {/* Status filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
          {['', 'pending', 'completed', 'cancelled', 'refunded'].map((s) => (
            <button
              key={s || 'all'}
              id={`status-filter-${s || 'all'}`}
              onClick={() => setStatusFilter(s)}
              className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-ghost'}`}
            >
              {s || 'All Orders'}
            </button>
          ))}
        </div>

        {error && <div className="alert alert-error" style={{ marginBottom: '20px' }}>{error}</div>}

        {isLoading ? (
          <Loader size={48} style={{ height: '300px' }} />
        ) : orders.length === 0 ? (
          <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📦</div>
            <p style={{ color: '#9899b3' }}>
              {user?.role === 'seller' ? 'No customer orders have come in yet.' : 'No orders found.'}
            </p>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px', display: 'inline-flex' }}>
              Browse Marketplace
            </Link>
          </div>
        ) : (
          <div className="glass-card animate-in" style={{ overflow: 'hidden' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>{user?.role === 'buyer' ? 'Provider' : 'Buyer'}</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Download</th>
                  {user?.role !== 'buyer' && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const sc = STATUS_COLORS[order.status] ?? STATUS_COLORS.refunded;
                  return (
                    <tr key={order.id} id={`order-row-${order.id}`}>
                      <td>
                        <div style={{ fontWeight: 500, color: '#f0f0ff', fontSize: '0.9rem' }}>
                          {order.product?.title ?? '—'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#5a5b70' }}>
                          {order.product?.format?.toUpperCase()}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>
                        {user?.role === 'buyer' ? order.seller?.name ?? '—' : order.buyer?.name ?? '—'}
                      </td>
                      <td style={{ fontWeight: 600, color: '#00d4aa' }}>
                        {order.currency} {order.amount?.toFixed(2)}
                      </td>
                      <td>
                        <span style={{ ...sc, padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 600, display: 'inline-block' }}>
                          {order.status}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>
                        {order.created_at ? new Date(order.created_at).toLocaleDateString() : '—'}
                      </td>
                      <td>
                        {order.download_url ? (
                          <a href={order.download_url} target="_blank" rel="noopener noreferrer"
                            className="btn btn-sm btn-secondary">
                            Download
                          </a>
                        ) : '—'}
                      </td>
                      {user?.role !== 'buyer' && (
                        <td>
                          <select
                            className="form-input"
                            style={{ width: 'auto', fontSize: '0.8rem', padding: '4px 8px' }}
                            value={order.status}
                            onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="refunded">Refunded</option>
                          </select>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
