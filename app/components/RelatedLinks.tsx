import Link from 'next/link'

export default function RelatedLinks({
  links,
}: {
  links: { href: string; label: string }[]
}) {
  return (
    <aside className="not-prose mt-12 border-t border-gray-200 pt-8">
      <h2 className="text-2xl font-bold mb-4">Related</h2>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="font-semibold underline underline-offset-2">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
