export default function Card({ image, title, subtitle, description, badge, onClick, children, style }) {
  return (
    <div className="card" onClick={onClick} style={style} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {image && (
        <div className="card-image">
          <div className="img-placeholder" style={{ height: '200px' }}>
            <span>{image}</span>
          </div>
        </div>
      )}
      <div className="card-body">
        {badge && <span className="badge badge-teal card-badge">{badge}</span>}
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {description && <p className="card-desc">{description}</p>}
        {children}
      </div>

      <style>{`
        .card {
          background: white;
          border-radius: var(--radius-xl);
          overflow: hidden;
          border: 1px solid var(--gray-100);
          transition: all var(--transition-base);
          display: flex;
          flex-direction: column;
        }

        .card[role="button"] {
          cursor: pointer;
        }

        .card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
          border-color: var(--teal-200);
        }

        .card-image {
          overflow: hidden;
        }

        .card-image .img-placeholder {
          transition: transform var(--transition-slow);
        }

        .card:hover .card-image .img-placeholder {
          transform: scale(1.05);
        }

        .card-body {
          padding: var(--space-5);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .card-badge {
          align-self: flex-start;
          margin-bottom: var(--space-3);
        }

        .card-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          margin-bottom: var(--space-2);
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-subtitle {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          margin-bottom: var(--space-2);
        }

        .card-desc {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
      `}</style>
    </div>
  )
}
