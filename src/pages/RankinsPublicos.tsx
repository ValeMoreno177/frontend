import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

type Ranking = {
  id: string
  posicion: number
  alumno: string
  depositos: number
  carrera: string
  grupo: string
}

export default function Rankings() {
  const [rankings, setRankings] = useState<Ranking[]>([])
  const [loading, setLoading] = useState(true)

  // 🔥 Aquí después conectarás tu backend
  useEffect(() => {
    // Simulación vacía (cuando conectes API aquí irá fetch)
    setRankings([])
    setLoading(false)
  }, [])

  return (
    <>
      <Navbar />

      <section className="bg-gray-50 min-h-screen py-12 px-6">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Rankings Públicos de Reciclaje
          </h1>

          <p className="text-gray-600 mb-8">
            Clasificación de alumnos según cantidad de depósitos realizados.
          </p>

          {/* Tabla */}
          <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

            {loading ? (
              <div className="p-8 text-center text-gray-500">
                Cargando ranking...
              </div>
            ) : rankings.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                Aún no hay depósitos registrados.
              </div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-gray-100 text-gray-700 text-sm">
                  <tr>
                    <th className="p-4">Posición</th>
                    <th className="p-4">Alumno</th>
                    <th className="p-4">Depósitos</th>
                    <th className="p-4">Carrera</th>
                    <th className="p-4">Grupo</th>
                  </tr>
                </thead>

                <tbody className="text-gray-700">
                  {rankings.map((item) => (
                    <tr key={item.id} className="border-t hover:bg-gray-50">
                      <td className="p-4">{item.posicion}</td>
                      <td className="p-4">{item.alumno}</td>
                      <td className="p-4 font-semibold">
                        {item.depositos}
                      </td>
                      <td className="p-4">{item.carrera}</td>
                      <td className="p-4">{item.grupo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}