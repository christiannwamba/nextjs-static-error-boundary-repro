// WORKAROUND DEMO (community workaround from issue #62046, NOT an official fix).
// When an App Router route throws during static/on-demand generation in a
// production build, Next falls back to the Pages Router 500 page. By providing
// this file, we at least control that fallback's appearance.
//
// Caveats (per the issue thread):
//  - This is the Pages Router. You cannot call Server Actions from here, so
//    logging an error to a server service is awkward (risk of leaking keys or
//    needing a separate API route).
//  - It is NOT the App Router error.tsx/global-error.tsx boundary; you don't get
//    the `error`/`digest` props or reset()/retry().
export default function Custom500() {
  return (
    <div
      data-testid="pages-500"
      style={{
        fontFamily: 'system-ui',
        padding: 32,
        background: '#f3e8ff',
        border: '3px solid #7c3aed',
      }}
    >
      <h1>🟪 CUSTOM pages/500.tsx (workaround)</h1>
      <p>
        Rendered by the Pages Router as a fallback for a static App Router throw.
      </p>
    </div>
  )
}
