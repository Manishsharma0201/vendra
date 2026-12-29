import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="rounded-2xl border border-indigo-100 bg-indigo-50 px-6 py-12 sm:px-12 sm:py-20">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
        Welcome to Vendra
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-slate-600 sm:text-lg">
        Browse the catalog and keep track of your favorites in your wishlist.
      </p>
      <Link to="/products" className="primary-link mt-7">
        Browse products <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  )
}
