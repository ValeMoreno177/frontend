import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function ResetPassword() {

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden")
      return
    }

    // Aquí irá la validación del token y actualización
    console.log("Nueva contraseña:", password)

    alert("Contraseña actualizada correctamente")
    navigate("/login")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white w-full max-w-md rounded-xl shadow-md p-8 border space-y-6">

        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Nueva Contraseña
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="password"
            placeholder="Nueva contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600"
            required
          />

          <input
            type="password"
            placeholder="Confirmar contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-600"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
          >
            Guardar nueva contraseña
          </button>

        </form>

      </div>
    </div>
  )
}