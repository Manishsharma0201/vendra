import { useRef, useState } from 'react'
import { Heart, Menu, ShoppingCart, X } from 'lucide-react'
import { useSelector } from 'react-redux'
import { Link, NavLink, useLocation } from 'react-router-dom'

const primaryLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
]

function ShoppingLink({ to, label, count, icon: Icon }) {
  return (
    <NavLink
      to={to}
      aria-label={`${label}, ${count} ${count === 1 ? 'item' : 'items'}`}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-lg px-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 aria-[current=page]:bg-indigo-50 aria-[current=page]:text-indigo-800 sm:px-2.5"
    >
      <Icon size={19} aria-hidden="true" />
      <span className="rounded-full bg-indigo-100 px-1.5 text-xs leading-5 font-semibold text-indigo-800 tabular-nums" aria-hidden="true">
        {count}
      </span>
    </NavLink>
  )
}

export default function Navbar() {
  const cartCount = useSelector((state) => state.cart.items.length)
  const wishlistCount = useSelector((state) => state.wishlist.items.length)
  const { key: locationKey } = useLocation()
  const [openLocation, setOpenLocation] = useState(null)
  const menuButton = useRef(null)
  const isMenuOpen = openLocation === locationKey

  function closeMenu() {
    setOpenLocation(null)
    menuButton.current.focus()
  }

  function handleMenuKeyDown(event) {
    if (isMenuOpen && event.key === 'Escape') {
      event.preventDefault()
      closeMenu()
    }
  }

  function handleMenuBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setOpenLocation(null)
    }
  }

  return (
    <header className="relative z-10 border-b border-slate-200 bg-white">
      <div className="site-container flex min-h-16 items-center gap-1 sm:gap-5">
        <Link to="/" className="mr-auto rounded-sm text-2xl font-bold tracking-tight text-indigo-700 sm:mr-0">
          Vendra
        </Link>

        <div onKeyDown={handleMenuKeyDown} onBlur={handleMenuBlur}>
          <button
            ref={menuButton}
            type="button"
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            className="grid size-11 cursor-pointer place-items-center rounded-lg text-slate-700 hover:bg-slate-100 sm:hidden"
            onClick={() => setOpenLocation(isMenuOpen ? null : locationKey)}
          >
            {isMenuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>

          <nav
            id="primary-navigation"
            aria-label="Primary"
            className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-slate-200 bg-white p-4 shadow-sm sm:static sm:flex sm:flex-row sm:border-0 sm:p-0 sm:shadow-none`}
          >
            {primaryLinks.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={isMenuOpen ? closeMenu : undefined}
                className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 aria-[current=page]:bg-indigo-50 aria-[current=page]:text-indigo-800"
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <nav aria-label="Shopping" className="flex items-center gap-1 sm:ml-auto">
          <ShoppingLink to="/wishlist" label="Wishlist" count={wishlistCount} icon={Heart} />
          <ShoppingLink to="/cart" label="Cart" count={cartCount} icon={ShoppingCart} />
        </nav>
      </div>
    </header>
  )
}
