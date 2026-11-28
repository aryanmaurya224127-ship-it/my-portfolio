import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certificates', href: '#certificates', id: 'certificates' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180
      let currentSection = 'home'

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id)

        if (section && scrollPosition >= section.offsetTop) {
          currentSection = link.id
        }
      })

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="navbar">

      {/* Logo */}
      <a
        href="#home"
        className="nav-logo"
        onClick={() => setMenuOpen(false)}
      >
        Aryan<span>.</span>
      </a>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className={activeSection === link.id ? 'active-link' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Contact Button */}
      <a
        href="#contact"
        className="nav-button"
        onClick={() => setMenuOpen(false)}
      >
        Let's Talk
      </a>

      {/* Mobile Toggle */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

    </nav>
  )
}

export default Navbar