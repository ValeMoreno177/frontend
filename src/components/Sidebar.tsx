import { Link } from "react-router-dom"

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md p-6 space-y-4">

      <h2 className="font-bold text-gray-700">
        Panel
      </h2>

      <Link to="/admin" className="block hover:text-green-700">
        Dashboard
      </Link>

      <Link to="/admin/usuarios" className="block hover:text-green-700">
        Usuarios
      </Link>

      <Link to="/admin/materiales" className="block hover:text-green-700">
        Materiales
      </Link>

      <Link to="/admin/depositos" className="block hover:text-green-700">
        Depósitos
      </Link>

      <Link to="/admin/estadisticas" className="block hover:text-green-700">
        Estadísticas
      </Link>

    </aside>
  )
}