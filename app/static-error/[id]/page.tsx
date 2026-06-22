// Fully static route per the customer's report.
export const dynamic = 'error'

// Pre-render only "ok" at build time. Any other id is rendered on-demand
// (statically) at the first runtime request -> that is where the throw happens.
export function generateStaticParams() {
  return [{ id: 'ok' }]
}

export default async function StaticErrorPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // Simulates a server-side data dependency that succeeds at build (id="ok")
  // but throws at runtime for a request whose data is bad/missing.
  if (id !== 'ok') {
    throw new Error(`Boom from /static-error/${id} (dynamic = "error")`)
  }

  return (
    <main style={{ fontFamily: 'system-ui', padding: 32 }}>
      <h1>OK: /static-error/{id}</h1>
      <p>This id was prebuilt and did not throw.</p>
    </main>
  )
}
