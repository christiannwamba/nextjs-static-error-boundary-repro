export default function NotFound() {
  return (
    <div
      data-testid="custom-not-found"
      style={{
        fontFamily: 'system-ui',
        padding: 32,
        background: '#eef6ff',
        border: '3px solid #06c',
      }}
    >
      <h1>🟦 CUSTOM not-found.tsx</h1>
      <p>This is our custom 404 (app/not-found.tsx).</p>
    </div>
  )
}
