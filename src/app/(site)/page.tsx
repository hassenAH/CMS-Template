// M0 placeholder. The real home page is built from CMS blocks in M2/M6.
export default function HomePage() {
  return (
    <div className="m0">
      <p className="m0__eyebrow">M0 · Foundation</p>
      <h1 className="m0__title">Quadro</h1>
      <p>
        Site skeleton is running. The CMS is at{' '}
        {/* /admin is a separate root layout (Payload), so a full page load is intended. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/admin">/admin</a>.
      </p>
    </div>
  )
}
