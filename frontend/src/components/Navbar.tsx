import '../styles/Navbar.css'
import { useEffect, useState } from 'react'
import { assets } from '../assets/assets'

const links = [
  { label: 'Features', href: '' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Guides', href: '' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isSolid, setIsSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('hero')
      const trigger = hero ? hero.offsetTop + hero.offsetHeight - 96 : 80
      setIsSolid(window.scrollY > trigger)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen)
    return () => document.body.classList.remove('menu-open')
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)
  const burgerIcon = isSolid || isOpen ? assets.burger_icon_black : assets.burger_icon_white

  return (
    <nav className={`navbar ${isSolid ? 'navbar--solid' : ''} flex justify-between items-center gap-4 px-4 py-3 md:px-8 md:py-4`}>
      <a href="#hero" className="flex gap-3 items-center" onClick={closeMenu}>
        <img src={isSolid ? assets.tindog_logo_orange : assets.tindog_logo} className='tindog-logo' alt="Tindog Logo" />
        <p className='tindog-slogan'>Tindog</p>
      </a>

      <div className="flex-1" />

      <ul className='nav-list hidden md:flex gap-4 items-center'>
        {links.map(link => (
          <li key={link.href}><a href={link.href}>{link.label}</a></li>
        ))}
      </ul>

      <a className='nav-pill-button hidden md:inline-flex px-5 py-2'>
        Get the app
      </a>

      <button
        className='nav-menu-button md:hidden'
        type="button"
        aria-label="Open navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <img src={burgerIcon} alt="" />
      </button>

      <button
        className={`nav-screen ${isOpen ? 'is-open' : ''}`}
        type="button"
        aria-label="Close navigation"
        onClick={closeMenu}
      />

        {/* Sidebar navigation for mobile view */}
      <aside className={`mobile-nav ${isOpen ? 'is-open' : ''} gap-8 p-6`} aria-hidden={!isOpen}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={assets.tindog_logo_orange} className='tindog-logo' alt="" />
            <p className='tindog-slogan-mobile'>Tindog</p>
          </div>
          <button className='mobile-nav-close' type="button" onClick={closeMenu}>
            <img src={assets.close_icon} alt="close" className='size-8' />
          </button>
        </div>

        <ul className='flex flex-col gap-4'>
          {links.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a href="#download" className='nav-pill-button mobile-cta px-5 py-3' onClick={closeMenu}>
          Get the app
        </a>
      </aside>
    </nav>
  )
}

export default Navbar
