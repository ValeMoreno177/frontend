import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8 text-sm text-gray-600">

        {/* Logo + Descripción */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-green-600 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold">
              G
            </div>
            <span className="font-semibold text-gray-800 text-lg">
              Green Core
            </span>
          </div>
          <p>
            Impulsando el reciclaje universitario para un futuro sostenible.
          </p>
        </div>

        {/* Información */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Información</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-green-600">Home</Link></li>
            <li><Link to="/objetivo" className="hover:text-green-600">Objetivo</Link></li>
            <li><Link to="/funcionamiento" className="hover:text-green-600">Funcionamiento</Link></li>
          </ul>
        </div>

        {/* Participa */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Participa</h4>
          <ul className="space-y-2">
            <li><Link to="/rankings" className="hover:text-green-600">Rankings</Link></li>
            <li><Link to="/login" className="hover:text-green-600">Iniciar Sesión</Link></li>
            <li><Link to="/registro" className="hover:text-green-600">Registrarse</Link></li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Contacto</h4>
          <p>Universidad Verde</p>
          <p>info@ecopuntos.edu</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t text-center py-4 text-xs text-gray-500">
        © 2026 Green Core. Todos los derechos reservados.
      </div>
    </footer>
  )
}