import { Link } from "react-router-dom"

export default function Registro() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-md rounded-xl shadow-md p-8 border">

        {/* Logo */}
        <div className="text-center mb-6">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="bg-green-600 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold">
              G
            </div>
            <span className="text-lg font-semibold text-gray-800">
              Green Core
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-800">
            Crear Cuenta de Estudiante
          </h1>

          <p className="text-gray-600 text-sm mt-2">
            Únete a la iniciativa de reciclaje de tu universidad.
          </p>
        </div>

        {/* Botón Google */}
        <button className="w-full bg-green-700 text-white py-2 rounded-lg font-medium hover:bg-green-800 transition mb-6">
          Registrarse con Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="grow border-t"></div>
          <span className="mx-4 text-gray-500 text-sm">o</span>
          <div className="grow border-t"></div>
        </div>

        {/* Formulario */}
        <form className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre Completo
            </label>
            <input
              type="text"
              placeholder="Tu nombre completo"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo Electrónico
            </label>
            <input
              type="email"
              placeholder="tu.correo@universidad.edu"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="Crea una contraseña segura"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Matrícula Universitaria
            </label>
            <input
              type="text"
              placeholder="Ej: A00123456"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
            />
          </div>

          {/* Carreras */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Carrera
            </label>
            <select className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none">
              <option value="">Selecciona tu carrera</option>
              <option>TSU en Desarrollo de Software</option>
              <option>Ingeniería en Desarrollo y Gestión de Software Multiplataforma</option>
              <option>Licenciatura en Capital Humano</option>
            </select>
          </div>

          {/* Cuatrimestre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cuatrimestre
            </label>
            <select className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none">
              <option value="">Selecciona tu cuatrimestre</option>

              {/* TSU */}
              <optgroup label="TSU (1° al 5°)">
                <option>1° Cuatrimestre</option>
                <option>2° Cuatrimestre</option>
                <option>3° Cuatrimestre</option>
                <option>4° Cuatrimestre</option>
                <option>5° Cuatrimestre</option>
              </optgroup>

              {/* Ingeniería / Licenciatura */}
              <optgroup label="Ingeniería / Licenciatura (7° al 10°)">
                <option>7° Cuatrimestre</option>
                <option>8° Cuatrimestre</option>
                <option>9° Cuatrimestre</option>
                <option>10° Cuatrimestre</option>
              </optgroup>

            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-2 rounded-lg font-medium hover:bg-green-800 transition"
          >
            Registrarse
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          ¿Ya tienes una cuenta?{" "}
          <Link to="/login" className="text-green-700 font-medium hover:underline">
            Iniciar Sesión
          </Link>
        </p>

      </div>
    </div>
  )
}