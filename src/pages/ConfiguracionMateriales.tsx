import { useEffect, useState } from "react";
import axios from "axios";

interface Material {
  id: number;
  nombre: string;
  descripcion: string;
  activo: boolean;
  fecha_creacion: string;
}

export default function Materiales() {
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    fetchMateriales();
  }, []);

  const fetchMateriales = async () => {
    const res = await axios.get("http://localhost:3000/api/materiales");
    setMateriales(res.data);
  };

  const guardarMaterial = async () => {
    if (!nombre) return alert("El nombre es obligatorio");

    await axios.post("http://localhost:3000/api/materiales", {
      nombre,
      descripcion,
    });

    setNombre("");
    setDescripcion("");
    fetchMateriales();
  };

  const eliminarMaterial = async (id: number) => {
    await axios.delete(`http://localhost:3000/api/materiales/${id}`);
    fetchMateriales();
  };

  return (
    <div className="p-8 space-y-8">

      <h1 className="text-3xl font-bold">
        Configuración de Materiales
      </h1>

      {/* Formulario */}
      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <h2 className="text-xl font-semibold">
          Añadir Nuevo Material
        </h2>

        <input
          type="text"
          placeholder="Nombre del material"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <button
          onClick={guardarMaterial}
          className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 transition"
        >
          Guardar Material
        </button>
      </div>

      {/* Tabla */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Materiales Registrados
        </h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Nombre</th>
              <th>Descripción</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {materiales.map((mat) => (
              <tr key={mat.id} className="border-b">
                <td className="py-2">{mat.nombre}</td>
                <td>{mat.descripcion}</td>
                <td>
                  {new Date(mat.fecha_creacion).toLocaleDateString()}
                </td>
                <td>
                  {mat.activo ? "Activo" : "Inactivo"}
                </td>
                <td>
                  <button
                    onClick={() => eliminarMaterial(mat.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}