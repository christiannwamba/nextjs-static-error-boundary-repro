export const metadata = {
  title: 'error-page-repro',
  description: 'Repro for custom error page not rendering under static rendering',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
