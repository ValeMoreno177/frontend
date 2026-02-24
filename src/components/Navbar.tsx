import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between">

      <Link to="/" className="text-green-700 font-bold text-lg">
        Green Core
      </Link>

      <div className="space-x-4">
        <Link to="/rankings" className="hover:text-green-700">
          Rankings
        </Link>
        <Link to="/registro" className="hover:text-green-700">
          Registro
        </Link>
        <Link to="/login" className="hover:text-green-700">
          Login
        </Link>
      </div>

    </nav>
  )
}