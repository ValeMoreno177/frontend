import { Link } from "react-router-dom"
import { useState } from "react"

export default function Registro() {

  const [rol, setRol] = useState("")
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    matricula: "",
    carrera: "",
    cuatrimestre: "",
    edificio: "",
    especialidad: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ rol, ...form })
    alert("Formulario enviado")
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-md rounded-xl shadow-md p-8 border">

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Crear Cuenta
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Selector de Rol */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Tipo de Usuario
            </label>
            <select
              name="rol"
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600"
              required
            >
              <option value="">Selecciona tipo</option>
              <option value="alumno">Alumno</option>
              <option value="tutor">Tutor</option>
              <option value="operador">Operador</option>
              <option value="administrador">Administrador</option>
            </select>
          </div>

          {/* Datos básicos */}
          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />

          {/* 🔥 SI ES ALUMNO */}
          {rol === "alumno" && (
            <>
              <input
                type="text"
                name="matricula"
                placeholder="Matrícula"
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
                required
              />

              <select
               name="carrera"
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
                required
              >
                <option value="">Selecciona Carrera</option>
                <option>TSU. Mantenimiento</option>
                <option>Lic. Capital Humano</option>
                <option>Ing. Desarrollo y Gestión de Software</option>
              </select>

              <select
                name="cuatrimestre"
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
                required
              >
                <option value="">Selecciona cuatrimestre</option>
                <option>1°</option>
                <option>2°</option>
                <option>3°</option>
                <option>4°</option>
                <option>5°</option>
                <option>7°</option>
                <option>8°</option>
                <option>9°</option>
                <option>10°</option>
              </select>

              {/* Edificio A - J */}
              <select
                name="edificio"
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
                required
              >
                <option value="">Edificio</option>
                {["A","B","C","D","E","F","G","H","I","J"].map((letra) => (
                  <option key={letra}>{letra}</option>
                ))}
              </select>
            </>
          )}

          {/* 🔥 SI NO ES ALUMNO */}
          {rol !== "" && rol !== "alumno" && (
            <input
              type="text"
              name="especialidad"
              placeholder="Especialidad / Área"
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          )}

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
          >
            Registrarse
          </button>

        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="text-green-700 font-medium hover:underline">
            Iniciar Sesión
          </Link>
        </p>

      </div>
    </div>
  )
}