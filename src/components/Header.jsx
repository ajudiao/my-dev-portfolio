import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import cv from '../cv/Andre_Judiao_CV.pdf'

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Projetos', path: '/projetos' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contato', path: '/contato' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 bg-dark-900/95 backdrop-blur-md border-b border-primary/10 z-50">
      <nav className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-gradient">
          @nder.dev
        </Link>

        {/* Menu Desktop */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className="text-gray-300 hover:text-primary transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={cv}
          download="Andre_Judiao_CV.pdf"
          className="hidden md:inline-flex btn btn-primary py-2 px-4 text-sm"
        >
          <Download size={16} />
          Baixar currículo
        </a>

        {/* Menu Mobile Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-primary hover:text-secondary transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-dark-800 border-t border-primary/10">
          <ul className="flex flex-col gap-4 px-4 md:px-8 py-6">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={cv}
                download="Andre_Judiao_CV.pdf"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors duration-300"
              >
                <Download size={18} />
                Baixar currículo
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Header
