'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div
      data-testid="custom-error"
      style={{
        fontFamily: 'system-ui',
        padding: 32,
        background: '#fff3f3',
        border: '3px solid #d00',
      }}
    >
      <h1>🟥 CUSTOM error.tsx</h1>
      <p>This is our custom error boundary (app/error.tsx).</p>
      <p>
        <strong>digest:</strong> {error.digest ?? '(none)'}
      </p>
      <button onClick={() => reset()}>reset()</button>
    </div>
  )
}
