import { Mail, Lock, LogIn, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Título */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Inicia Sesión en <span className="text-green-700">Green Core</span>
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Introduce tus credenciales para acceder a tu cuenta.
          </p>
        </div>

        {/* Formulario */}
        <form className="space-y-5">
          {/* Correo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo electrónico o usuario
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="tu.correo@universidad.edu"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
              />
            </div>
          </div>

          {/* Contraseña */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
              />
            </div>
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold py-2.5 rounded-lg transition duration-300"
          >
            <LogIn size={18} />
            Iniciar Sesión
          </button>
        </form>

        {/* Links inferiores */}
        <div className="mt-6 space-y-3 text-center text-sm">
          <Link
            to="/recuperar"
            className="text-sm text-green-700 hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </Link>

          <Link
            to="/registro"
            className="flex items-center justify-center gap-2 text-green-700 hover:underline"
          >
            <UserPlus size={16} />
            ¿No tienes una cuenta? Regístrate aquí.
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
