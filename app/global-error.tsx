'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body
        data-testid="custom-global-error"
        style={{
          fontFamily: 'system-ui',
          padding: 32,
          background: '#fff8e6',
          border: '3px solid #b8860b',
        }}
      >
        <h1>🟨 CUSTOM global-error.tsx</h1>
        <p>This is our custom global error boundary (app/global-error.tsx).</p>
        <p>
          <strong>digest:</strong> {error.digest ?? '(none)'}
        </p>
        <button onClick={() => reset()}>reset()</button>
      </body>
    </html>
  )
}
