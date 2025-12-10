import { profile } from '../data/siteContent.js'

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#inside', label: "What’s Inside" },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-black/70 backdrop-blur border-b border-white/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a
          href="#hero"
          className="tilt-3d text-sm font-semibold tracking-wide text-portfolio-accent uppercase"
        >
          {profile.name} • Portfolio
        </a>
        <ul className="flex list-none items-center gap-6 text-xs sm:text-sm font-medium text-slate-200">
          {links.map((link) => (
            <li key={link.href} className="tilt-3d">
              <a
                href={link.href}
                className="hover:text-portfolio-accent transition-colors no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
