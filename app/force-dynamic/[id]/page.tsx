// The customer's working case. Identical throw logic to /static-error,
// only the `dynamic` export differs.
export const dynamic = 'force-dynamic'

export default async function ForceDynamicPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  if (id !== 'ok') {
    throw new Error(`Boom from /force-dynamic/${id} (dynamic = "force-dynamic")`)
  }

  return (
    <main style={{ fontFamily: 'system-ui', padding: 32 }}>
      <h1>OK: /force-dynamic/{id}</h1>
    </main>
  )
}
