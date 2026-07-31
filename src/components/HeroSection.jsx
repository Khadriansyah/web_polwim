export default function HeroSection({ title, subtitle, compact = false }) {
  return (
    <section className={`hero-page ${compact ? 'hero-compact' : ''}`}>
      <div className="hero-page-bg">
        <div className="hero-page-pattern"></div>
        <div className="hero-page-gradient"></div>
      </div>
      <div className="container hero-page-content">
        <h1 className="hero-page-title animate-fade-in-up">{title}</h1>
        {subtitle && <p className="hero-page-subtitle animate-fade-in-up delay-1">{subtitle}</p>}
      </div>

      <style>{`
        .hero-page {
          position: relative;
          min-height: 280px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-top: var(--navbar-height);
        }

        .hero-compact {
          min-height: 200px;
        }

        .hero-page-bg {
          position: absolute;
          inset: 0;
        }

        .hero-page-pattern {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 50%, var(--teal-600) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, var(--teal-500) 0%, transparent 40%),
            radial-gradient(circle at 50% 80%, var(--teal-800) 0%, transparent 50%),
            linear-gradient(135deg, var(--teal-800) 0%, var(--teal-700) 50%, var(--teal-900) 100%);
          opacity: 1;
        }

        .hero-page-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 60%, rgba(4, 47, 46, 0.3) 100%);
        }

        .hero-page-content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: var(--space-16) var(--space-6);
        }

        .hero-page-title {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          color: white;
          margin-bottom: var(--space-4);
          letter-spacing: -0.02em;
        }

        .hero-page-subtitle {
          font-size: var(--font-size-lg);
          color: var(--teal-100);
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .hero-page {
            min-height: 220px;
          }
          .hero-page-title {
            font-size: var(--font-size-2xl);
          }
          .hero-page-subtitle {
            font-size: var(--font-size-base);
          }
        }
      `}</style>
    </section>
  )
}
