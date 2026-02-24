import { Link } from "react-router-dom"

export default function AdminDashboard() {
  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold text-gray-800">
        Panel de Administración
      </h1>

      {/* Cards resumen */}
      <div className="grid md:grid-cols-4 gap-4">

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Usuarios Registrados</p>
          <h2 className="text-2xl font-bold text-blue-600">150</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Depósitos</p>
          <h2 className="text-2xl font-bold text-green-700">480</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Piezas</p>
          <h2 className="text-2xl font-bold text-indigo-600">3,250</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Material más depositado</p>
          <h2 className="text-xl font-bold text-gray-800">PET</h2>
        </div>

      </div>

      {/* Accesos rápidos */}
      <div className="grid md:grid-cols-3 gap-4">

        <Link to="/admin/usuarios" className="bg-white p-6 rounded-xl shadow border hover:shadow-lg transition">
          👥 Gestión de Usuarios
        </Link>

        <Link to="/admin/materiales" className="bg-white p-6 rounded-xl shadow border hover:shadow-lg transition">
          ♻ Gestión de Materiales
        </Link>

        <Link to="/admin/depositos" className="bg-white p-6 rounded-xl shadow border hover:shadow-lg transition">
          📦 Gestión de Depósitos
        </Link>

      </div>

    </div>
  )
}