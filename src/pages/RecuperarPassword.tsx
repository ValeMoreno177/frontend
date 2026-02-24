import { useState } from "react"
import { Link } from "react-router-dom"

export default function RecuperarPassword() {

  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Aquí irá llamada al backend
    console.log("Enviar correo a:", email)

    alert("Si el correo existe, recibirás instrucciones.")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white w-full max-w-md rounded-xl shadow-md p-8 border space-y-6">

        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Recuperar Contraseña
          </h1>
          <p className="text-gray-600 text-sm mt-2">
            Ingresa tu correo para enviarte un enlace de recuperación.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            placeholder="correo@universidad.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600 focus:outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
          >
            Enviar enlace
          </button>

        </form>

        <p className="text-center text-sm text-gray-600">
          <Link to="/login" className="text-green-700 hover:underline">
            Volver al Login
          </Link>
        </p>

      </div>
    </div>
  )
}