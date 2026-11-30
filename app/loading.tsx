export default function Loading() {
  return (
    <main className="state-page">
      <div className="loading-state" role="status">
        <span className="loading-spinner" aria-hidden="true" />
        <p>Getting your next bite ready...</p>
      </div>
    </main>
  );
}
