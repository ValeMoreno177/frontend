export default function AdminDepositos() {
  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold text-gray-800">
        Gestión de Depósitos
      </h1>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-xl shadow border grid md:grid-cols-4 gap-4">

        <input
          type="date"
          className="border rounded-lg px-3 py-2"
        />

        <select className="border rounded-lg px-3 py-2">
          <option>Todos los materiales</option>
          <option>PET</option>
          <option>Aluminio</option>
        </select>

        <input
          type="text"
          placeholder="Buscar alumno"
          className="border rounded-lg px-3 py-2"
        />

        <button className="bg-green-700 text-white rounded-lg">
          Filtrar
        </button>

      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl shadow border p-4">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Fecha</th>
              <th className="p-2">Alumno</th>
              <th className="p-2">Material</th>
              <th className="p-2">Piezas</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
        </table>
      </div>

    </div>
  )
}