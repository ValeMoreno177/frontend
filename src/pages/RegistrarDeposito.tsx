import { useState } from "react";
import { LayoutDashboard, Package, History } from "lucide-react";

const RegistrarDeposito = () => {
  const [material, setMaterial] = useState("");
  const [cantidad, setCantidad] = useState<number | "">("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!material || !cantidad || !fecha || !hora) {
      alert("Por favor completa todos los campos.");
      return;
    }

    const nuevoDeposito = {
      material,
      cantidad,
      fecha,
      hora,
    };

    console.log("Depósito registrado:", nuevoDeposito);

    alert("Depósito registrado correctamente ✅");

    // Reset
    setMaterial("");
    setCantidad("");
    setFecha("");
    setHora("");
  };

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
            <div className="flex items-center gap-2 text-gray-600 hover:text-green-700 cursor-pointer">
              <LayoutDashboard size={18} />
              Perfil
            </div>

            <div className="flex items-center gap-2 text-green-700 font-medium cursor-pointer">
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

        <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-2">
            Registrar Nuevo Depósito
          </h2>

          <p className="text-gray-500 mb-6 text-sm">
            Completa los siguientes campos para registrar tu aporte.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Tipo de Material */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de Material
              </label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="">Selecciona un material</option>
                <option value="PET">PET</option>
                <option value="Aluminio">Aluminio</option>
              </select>
            </div>

            {/* Cantidad de Piezas */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cantidad de Piezas
              </label>
              <input
                type="number"
                min="1"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
                placeholder="Ej. 5"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {/* Fecha */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha del Depósito
              </label>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {/* Hora */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hora del Depósito
              </label>
              <input
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {/* Botón */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition"
              >
                Registrar Depósito
              </button>
            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-500 mt-8">
          © 2026 Green Core. Todos los derechos reservados.
        </div>

      </main>
    </div>
  );
};

export default RegistrarDeposito;