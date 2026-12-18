import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-base-100 text-base-content">
      <h1 className="text-6xl font-extrabold text-primary">404</h1>
      <p>Бобо убежал в нору. Такой страницы нет.</p>
      <Link to="/" className="btn btn-primary">На главную</Link>
    </div>
  )
}
