import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface Deposito {
  id: number;
  estudiante: string;
  material: string;
  fecha: string;
  estado: string;
}

export default function Reportes() {
  const [depositos, setDepositos] = useState<Deposito[]>([]);
  const [graficaMes, setGraficaMes] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/api/reportes");
    setDepositos(res.data.depositos);
    setGraficaMes(res.data.porMes);
    setTotal(res.data.total);
  };

  return (
    <div className="p-8 space-y-8">

      <h1 className="text-3xl font-bold">
        Reportes y Estadísticas
      </h1>

      {/* Resumen */}
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-gray-500">Total de Depósitos Registrados</p>
        <h2 className="text-3xl font-bold mt-2">{total}</h2>
      </div>

      {/* Gráfica por mes */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Depósitos por Mes
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={graficaMes}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Tabla */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Depósitos Recientes
        </h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th>ID</th>
              <th>Fecha</th>
              <th>Material</th>
              <th>Estudiante</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {depositos.map((dep) => (
              <tr key={dep.id} className="border-b">
                <td>{dep.id}</td>
                <td>{new Date(dep.fecha).toLocaleDateString()}</td>
                <td>{dep.material}</td>
                <td>{dep.estudiante}</td>
                <td>{dep.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}