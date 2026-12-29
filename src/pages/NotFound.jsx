import { Link } from 'react-router-dom'
import PageIntro from '../components/common/PageIntro'

export default function NotFound() {
  return (
    <section>
      <p className="mb-3 text-sm font-semibold text-indigo-700">404</p>
      <PageIntro title="Page not found" description="The address you entered does not match a page in Vendra." />
      <Link to="/" className="primary-link mt-7">Back to home</Link>
    </section>
  )
}
