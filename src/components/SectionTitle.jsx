export default function SectionTitle({ title, subtitle, light = false, align = 'center' }) {
  return (
    <div className={`section-title ${light ? 'section-title-light' : ''}`} style={{ textAlign: align }}>
      <div className="section-title-bar" style={align !== 'center' ? { margin: '0 0 var(--space-4) 0' } : {}}></div>
      <h2 className="section-title-text">{title}</h2>
      {subtitle && <p className="section-title-sub">{subtitle}</p>}

      <style>{`
        .section-title {
          margin-bottom: var(--space-10);
        }

        .section-title-bar {
          width: 48px;
          height: 4px;
          border-radius: 2px;
          background: linear-gradient(90deg, var(--teal-500), var(--teal-400));
          margin: 0 auto var(--space-4);
        }

        .section-title-light .section-title-bar {
          background: linear-gradient(90deg, var(--teal-300), var(--teal-200));
        }

        .section-title-text {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: var(--space-3);
        }

        .section-title-light .section-title-text {
          color: white;
        }

        .section-title-sub {
          font-size: var(--font-size-lg);
          color: var(--gray-500);
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .section-title-light .section-title-sub {
          color: var(--teal-200);
        }

        @media (max-width: 768px) {
          .section-title-text {
            font-size: var(--font-size-2xl);
          }
          .section-title-sub {
            font-size: var(--font-size-base);
          }
        }
      `}</style>
    </div>
  )
}
