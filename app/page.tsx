import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', padding: 32, lineHeight: 1.6 }}>
      <h1>error-page-repro</h1>
      <p>Each link renders a route whose server component throws at render.</p>
      <ul>
        <li>
          <Link href="/static-error/boom">/static-error/boom</Link> — route has{' '}
          <code>export const dynamic = &apos;error&apos;</code> (static,
          on-demand param)
        </li>
        <li>
          <Link href="/force-dynamic/boom">/force-dynamic/boom</Link> — route has{' '}
          <code>export const dynamic = &apos;force-dynamic&apos;</code>
        </li>
        <li>
          <Link href="/notfound">/notfound</Link> — calls <code>notFound()</code>{' '}
          (custom 404 control case)
        </li>
        <li>
          <Link href="/does-not-exist">/does-not-exist</Link> — real 404
        </li>
      </ul>
    </main>
  )
}
