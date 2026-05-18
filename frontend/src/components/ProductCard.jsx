/**
 * ProductCard — market record summary card
 */
export default function ProductCard({ product, onClick }) {
  const categoryIcons = {
    Vegetables: '🥬',
    Grains: '🌾',
    Fuel: '⛽',
    Electronics: '📱',
    Household: '🧴',
  };

  const subtitle = product.description?.length > 110
    ? `${product.description.slice(0, 110)}…`
    : product.description;

  return (
    <div
      id={`product-card-${product.id}`}
      className="product-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      <div className="product-card__img-wrapper">
        <span style={{ fontSize: '4rem' }}>{categoryIcons[product.category] ?? '📊'}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        <div className="product-card__topline">
          <span className="product-card__category">{product.category || 'Market Record'}</span>
          {product.is_featured && <span className="badge badge-warning">Featured</span>}
        </div>
        <h3 className="product-card__title">{product.title}</h3>

        <span className="product-card__seller">
          {product.market_location} • {product.market_date ? new Date(product.market_date).toLocaleDateString() : 'Latest'}
        </span>

        <p className="product-card__summary">{subtitle}</p>

        <div className="product-card__location">
          <span>{product.unit}</span>
          <span>•</span>
          <span>{product.source_name || 'Community source'}</span>
        </div>

        <div className="product-card__rating">
          <span>Shared by</span>
          <span style={{ color: 'var(--text-muted)', marginLeft: '4px' }}>
            {product.seller?.name || 'Verified contributor'}
          </span>
        </div>

        <div className="product-card__price-row">
          <span className="product-card__price">{product.currency} {Number(product.price).toFixed(2)}</span>
          <span className="product-card__old-price">per {product.unit}</span>
        </div>
      </div>

      <div className="product-card__action">
        <span style={{ fontSize: '1.1rem' }}>👁</span> View record
      </div>
    </div>
  );
}
