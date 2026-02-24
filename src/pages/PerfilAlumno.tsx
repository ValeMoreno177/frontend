import {
  LayoutDashboard,
  Package,
  History,
  User,
} from "lucide-react";

const PerfilAlumno = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r flex flex-col justify-between">
        <div>
          <div className="p-6 border-b">
            <h1 className="text-green-800 font-bold text-lg">
              Green Core
            </h1>
          </div>

          <nav className="p-4 space-y-2">
            <div className="flex items-center gap-2 text-green-700 font-medium cursor-pointer">
              <LayoutDashboard size={18} />
              Perfil
            </div>

            <div className="flex items-center gap-2 text-gray-600 hover:text-green-700 cursor-pointer">
              <Package size={18} />
              Registrar Depósito
            </div>

            <div className="flex items-center gap-2 text-gray-600 hover:text-green-700 cursor-pointer">
              <History size={18} />
              Historial de Depósitos
            </div>
          </nav>
        </div>

        <div className="p-4 border-t text-sm text-gray-600">
          Sofía Martínez
        </div>
      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 p-8">

        {/* TÍTULO */}
        <h2 className="text-2xl font-bold mb-6">
          Perfil del Alumno
        </h2>

        <div className="grid grid-cols-3 gap-6">

          {/* DATOS PERSONALES */}
          <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <User size={18} className="text-green-700" />
              <h3 className="font-semibold">
                Datos Personales y Académicos
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-6 text-sm">

              <div>
                <p className="text-gray-500">Nombre</p>
                <p className="font-medium text-gray-800">
                  Sofía Martínez
                </p>
              </div>

              <div>
                <p className="text-gray-500">Matrícula</p>
                <p className="font-medium text-gray-800">
                  U2023001
                </p>
              </div>

              <div>
                <p className="text-gray-500">Carrera</p>
                <p className="font-medium text-gray-800">
                  Ingeniería Ambiental
                </p>
              </div>

              <div>
                <p className="text-gray-500">Semestre</p>
                <p className="font-medium text-gray-800">
                  5° Semestre
                </p>
              </div>

              <div>
                <p className="text-gray-500">Correo</p>
                <p className="font-medium text-gray-800">
                  sofia.martinez@universidad.edu
                </p>
              </div>

              <div>
                <p className="text-gray-500">Teléfono</p>
                <p className="font-medium text-gray-800">
                  +52 222 123 4567
                </p>
              </div>

            </div>
          </div>

          {/* RESUMEN DEPÓSITOS */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold mb-4">
              Resumen de Depósitos
            </h3>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-gray-500">
                  Total de Depósitos
                </p>
                <p className="text-2xl font-bold text-gray-800">
                  12
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Total PET (kg)
                </p>
                <p className="text-xl font-semibold text-green-700">
                  18.5 kg
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Total Aluminio (kg)
                </p>
                <p className="text-xl font-semibold text-green-700">
                  9.2 kg
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* HISTORIAL RECIENTE */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
          <h3 className="font-semibold mb-4">
            Historial de Depósitos Recientes
          </h3>

          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b">
              <tr>
                <th className="py-2">Material</th>
                <th>Peso (kg)</th>
                <th>Fecha</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody className="divide-y">

              <tr>
                <td className="py-3">PET</td>
                <td>2.5 kg</td>
                <td>2026-02-20</td>
                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                    Validado
                  </span>
                </td>
              </tr>

              <tr>
                <td className="py-3">Aluminio</td>
                <td>1.2 kg</td>
                <td>2026-02-18</td>
                <td>
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                    Pendiente
                  </span>
                </td>
              </tr>

              <tr>
                <td className="py-3">PET</td>
                <td>3.0 kg</td>
                <td>2026-02-15</td>
                <td>
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">
                    Rechazado
                  </span>
                </td>
              </tr>

            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <div className="text-center text-xs text-gray-500 mt-8">
          © 2026 Green Core. Todos los derechos reservados.
        </div>

      </main>
    </div>
  );
};

export default PerfilAlumno;