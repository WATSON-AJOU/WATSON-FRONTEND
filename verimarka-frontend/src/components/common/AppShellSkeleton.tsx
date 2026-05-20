export default function AppShellSkeleton() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="topbar app-shell-skeleton-topbar" aria-hidden="true">
          <span className="skeleton-line app-shell-skeleton-brand" />
          <span className="skeleton-line app-shell-skeleton-nav" />
          <span className="skeleton-circle" />
        </div>
      </header>
      <main>
        <section className="app-shell-skeleton">
          <span className="skeleton-line app-shell-skeleton-title" />
          <span className="skeleton-line app-shell-skeleton-copy" />
          <span className="skeleton-line app-shell-skeleton-copy app-shell-skeleton-copy--short" />
          <div className="home-activity-grid app-shell-skeleton-grid">
            {Array.from({ length: 3 }).map((_, index) => (
              <article key={index} className="glass-activity-card activity-skeleton-card">
                <span className="skeleton-line skeleton-line--badge" />
                <span className="thumb skeleton-block" />
                <span className="skeleton-line skeleton-line--title" />
                <span className="skeleton-line" />
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
