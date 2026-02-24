import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";

interface DepositoMes {
  mes: string;
  total_depositos: number;
}

export default function DepositosChart() {
  const [data, setData] = useState<DepositoMes[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/dashboard/depositos-mes")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">
        Depósitos Realizados por Mes
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="mes" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total_depositos" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}