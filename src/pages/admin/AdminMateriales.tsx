import { useState } from "react"

export default function AdminMateriales() {
  const [materiales] = useState([
    { id: 1, nombre: "PET", estatus: "Activo" },
    { id: 2, nombre: "Aluminio", estatus: "Activo" }
  ])

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold text-gray-800">
        Gestión de Materiales
      </h1>

      <button className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
        + Registrar Material
      </button>

      <div className="bg-white rounded-xl shadow border p-4">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Material</th>
              <th className="p-2 text-left">Estatus</th>
              <th className="p-2 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {materiales.map((m) => (
              <tr key={m.id} className="border-t">
                <td className="p-2">{m.nombre}</td>
                <td className="p-2">{m.estatus}</td>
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