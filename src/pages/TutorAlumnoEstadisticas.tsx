import { useState } from "react"

export default function TutorAlumnoEstadisticas() {
  const [alumno, setAlumno] = useState("")

  return (
    <div className="p-6 space-y-6">

      {/* Título */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Estadísticas del Alumno
        </h1>
        <p className="text-gray-600 text-sm">
          Consulta el rendimiento individual de un alumno tutorado.
        </p>
      </div>

      {/* Selector de Alumno */}
      <div className="bg-white p-4 rounded-xl shadow border">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Seleccionar Alumno
        </label>
        <select
          value={alumno}
          onChange={(e) => setAlumno(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
        >
          <option value="">Seleccionar alumno</option>
          <option>Juan Pérez</option>
          <option>María López</option>
        </select>
      </div>

      {/* Cards resumen */}
      <div className="grid md:grid-cols-4 gap-4">

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Depósitos</p>
          <h2 className="text-2xl font-bold text-green-700">24</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Piezas</p>
          <h2 className="text-2xl font-bold text-blue-600">320</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Material más frecuente</p>
          <h2 className="text-xl font-bold text-gray-800">PET</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Último Depósito</p>
          <h2 className="text-xl font-bold text-gray-800">15/02/2026</h2>
        </div>

      </div>

      {/* Gráfica (placeholder para futura integración) */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="font-semibold text-gray-700 mb-4">
          Depósitos por Mes
        </h2>

        <div className="h-64 flex items-center justify-center text-gray-400">
          Aquí irá la gráfica conectada a la base de datos
        </div>
      </div>

      {/* Tabla historial */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="font-semibold text-gray-700 mb-4">
          Historial de Depósitos
        </h2>

        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2 text-left">Fecha</th>
              <th className="p-2 text-left">Material</th>
              <th className="p-2 text-left">Piezas</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-2">10/02/2026</td>
              <td className="p-2">Aluminio</td>
              <td className="p-2">40</td>
            </tr>
            <tr className="border-t">
              <td className="p-2">05/02/2026</td>
              <td className="p-2">PET</td>
              <td className="p-2">25</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  )
}