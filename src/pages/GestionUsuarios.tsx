import { useEffect, useState } from "react";
import axios from "axios";

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  estado: string;
  ultima_conexion: string | null;
}

export default function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [filtroRol, setFiltroRol] = useState("todos");

  useEffect(() => {
    fetchUsuarios();
  }, [filtroEstado, filtroRol]);

  const fetchUsuarios = async () => {
    const res = await axios.get("http://localhost:3000/api/usuarios", {
      params: {
        estado: filtroEstado,
        rol: filtroRol,
      },
    });
    setUsuarios(res.data);
  };

  const cambiarEstado = async (id: number, nuevoEstado: string) => {
    await axios.put(`http://localhost:3000/api/usuarios/${id}`, {
      estado: nuevoEstado,
    });
    fetchUsuarios();
  };

  return (
    <div className="p-8 space-y-6">

      <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>

      {/* Filtros */}
      <div className="flex gap-4">
        <select
          onChange={(e) => setFiltroEstado(e.target.value)}
          className="border p-2 rounded-lg"
        >
          <option value="todos">Estado: Todos</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
          <option value="pendiente">Pendiente</option>
        </select>

        <select
          onChange={(e) => setFiltroRol(e.target.value)}
          className="border p-2 rounded-lg"
        >
          <option value="todos">Rol: Todos</option>
          <option value="administrador">Administrador</option>
          <option value="editor">Editor</option>
          <option value="usuario">Usuario</option>
        </select>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl shadow p-6">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Última Conexión</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="py-2">{u.nombre}</td>
                <td>{u.email}</td>
                <td>{u.rol}</td>
                <td>{u.estado}</td>
                <td>
                  {u.ultima_conexion
                    ? new Date(u.ultima_conexion).toLocaleString()
                    : "—"}
                </td>
                <td className="flex gap-2">
                  {u.estado !== "activo" && (
                    <button
                      onClick={() => cambiarEstado(u.id, "activo")}
                      className="bg-green-600 text-white px-2 py-1 rounded"
                    >
                      Activar
                    </button>
                  )}

                  {u.estado !== "inactivo" && (
                    <button
                      onClick={() => cambiarEstado(u.id, "inactivo")}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Desactivar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}