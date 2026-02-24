import {
  LayoutDashboard,
  Package,
  History,
  Scale,
} from "lucide-react";

const HistorialDepositos = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r flex flex-col justify-between">
        <div>
          <div className="p-6 border-b">
            <h1 className="text-green-800 font-bold text-lg">Green Core</h1>
          </div>

          <nav className="p-4 space-y-2">
            <div className="flex items-center gap-2 text-gray-600 hover:text-green-700 cursor-pointer">
              <LayoutDashboard size={18} />
              Perfil
            </div>
            <div className="flex items-center gap-2 text-gray-600 hover:text-green-700 cursor-pointer">
              <Package size={18} />
              Registrar Depósito
            </div>
            <div className="flex items-center gap-2 text-green-700 font-medium cursor-pointer">
              <History size={18} />
              Historial de Depósitos
            </div>
          </nav>
        </div>

        <div className="p-4 border-t text-sm text-gray-600">Sofía Martínez</div>
      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 p-8">
        {/* Título */}
        <h2 className="text-2xl font-bold mb-6">Historial de Depósitos</h2>

        {/* Cards resumen */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Total depósitos */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-gray-500">Total Depósitos</p>
              <Package size={18} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">10</h3>
            <p className="text-xs text-gray-400">Depósitos registrados</p>
          </div>

          {/* Validados */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-gray-500">Depósitos Validados</p>
              <History size={18} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">8</h3>
            <p className="text-xs text-gray-400">
              Aprobados por administración
            </p>
          </div>

          {/* Total kg */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-gray-500">Material Reciclado (kg)</p>
              <Scale size={18} className="text-green-600" />
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <h3 className="font-semibold mb-4">Filtros de Depósitos</h3>

          <div className="grid grid-cols-5 gap-4 mb-4">
            <input
              placeholder="Buscar por material..."
              className="border rounded-lg px-3 py-2"
            />
            <select className="border rounded-lg px-3 py-2">
              <option>Selecciona material</option>
            </select>
            <select className="border rounded-lg px-3 py-2">
              <option>Selecciona estado</option>
            </select>
            <input type="date" className="border rounded-lg px-3 py-2" />
            <input type="date" className="border rounded-lg px-3 py-2" />
          </div>

          <div className="flex justify-end gap-3">
            <button className="px-4 py-2 border rounded-lg">
              Restablecer Filtros
            </button>
            <button className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800">
              Aplicar Filtros
            </button>
          </div>
        </div>

        {/* Tabla */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-4">Detalle de Depósitos</h3>

          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b">
              <tr>
                <th className="py-2">Fecha</th>
                <th>Material</th>
                <th>Depósitos</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              <tr>
                <td className="py-3">2023-10-26</td>
                <td>Plástico</td>
                <td>1.50</td>
                <td>1</td>
                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                    Validado
                  </span>
                </td>
              </tr>

              <tr>
                <td className="py-3">2023-10-22</td>
                <td>Plástico</td>
                <td>0.70</td>
                <td>1</td>
                <td>
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">
                    Rechazado
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-500 mt-8">
          © 2026 Green Core. Todos los derechos reservados.
        </div>
      </main>
    </div>
  );
};

export default HistorialDepositos;
