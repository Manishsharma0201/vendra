export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="site-container py-5 text-sm text-slate-600">
        <small className="text-sm">© {new Date().getFullYear()} Vendra</small>
      </div>
    </footer>
  )
}
