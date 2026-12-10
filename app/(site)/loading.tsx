export default function SiteLoading() {
  return (
    <div className="portfolio-panel-loading" role="status" aria-live="polite" aria-busy="true">
      <span className="portfolio-loading__indicator" aria-hidden="true" />
      <span className="sr-only">Loading page</span>
    </div>
  )
}
