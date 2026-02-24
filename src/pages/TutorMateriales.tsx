import { useState } from "react"

export default function TutorMateriales() {
  const [materialSeleccionado, setMaterialSeleccionado] = useState("")

  return (
    <div className="p-6 space-y-6">

      {/* Título */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Información de Materiales
        </h1>
        <p className="text-gray-600 text-sm">
          Consulta información y estadísticas de los residuos registrados.
        </p>
      </div>

      {/* Tabla materiales */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2 text-left">Material</th>
              <th className="p-2 text-left">Total Depósitos</th>
              <th className="p-2 text-left">Total Piezas</th>
              <th className="p-2 text-left">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-2">PET</td>
              <td className="p-2">120</td>
              <td className="p-2">980</td>
              <td className="p-2">
                <button
                  onClick={() => setMaterialSeleccionado("PET")}
                  className="text-green-700 font-medium hover:underline"
                >
                  Ver Detalle
                </button>
              </td>
            </tr>

            <tr className="border-t">
              <td className="p-2">Aluminio</td>
              <td className="p-2">85</td>
              <td className="p-2">620</td>
              <td className="p-2">
                <button
                  onClick={() => setMaterialSeleccionado("Aluminio")}
                  className="text-green-700 font-medium hover:underline"
                >
                  Ver Detalle
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Detalle Material */}
      {materialSeleccionado && (
        <div className="bg-white p-6 rounded-xl shadow border space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Estadísticas de {materialSeleccionado}
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Total Depósitos</p>
              <p className="text-xl font-bold text-green-700">120</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Total Piezas</p>
              <p className="text-xl font-bold text-blue-600">980</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Alumno más activo</p>
              <p className="text-lg font-bold text-gray-800">
                Juan Pérez
              </p>
            </div>
          </div>

          <div className="h-48 flex items-center justify-center text-gray-400">
            Aquí irá la gráfica del material
          </div>
        </div>
      )}

    </div>
  )
}