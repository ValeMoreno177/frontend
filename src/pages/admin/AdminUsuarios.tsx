import { useState } from "react"

export default function AdminUsuarios() {
  const [usuarios] = useState([
    { id: 1, nombre: "Juan Pérez", rol: "Alumno", estatus: "Activo" },
    { id: 2, nombre: "Laura Gómez", rol: "Tutor", estatus: "Inactivo" }
  ])

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold text-gray-800">
        Gestión de Usuarios
      </h1>

      <button className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
        + Registrar Usuario
      </button>

      <div className="bg-white rounded-xl shadow border p-4">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2 text-left">Nombre</th>
              <th className="p-2 text-left">Rol</th>
              <th className="p-2 text-left">Estatus</th>
              <th className="p-2 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="p-2">{u.nombre}</td>
                <td className="p-2">{u.rol}</td>
                <td className="p-2">{u.estatus}</td>
                <td className="p-2 space-x-2">
                  <button className="text-blue-600 hover:underline">Editar</button>
                  <button className="text-red-600 hover:underline">Desactivar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}