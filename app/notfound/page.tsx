import { notFound } from 'next/navigation'

export const dynamic = 'error'

export default function NotFoundTrigger() {
  // Control case: notFound() works under static rendering per the customer.
  notFound()
}
