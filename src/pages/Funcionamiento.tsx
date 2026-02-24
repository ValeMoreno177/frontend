import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Card = ({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 text-center border hover:shadow-lg transition">
      <div className="w-8 h-8 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold">
        {number}
      </div>

      <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default function Funcionamiento() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-50 min-h-screen py-12 px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Hero */}
          <div className="bg-gray-100 rounded-xl p-10 text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              Cómo Funciona Green Core
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Descubre los sencillos pasos para unirte a nuestra iniciativa de
              reciclaje y cómo puedes contribuir a un campus más verde.
            </p>
          </div>

          {/* Flujo de Registro */}
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Flujo de Registro de Usuarios
          </h2>

          <p className="text-gray-600 mb-8">
            Para empezar a acumular Green Core y transformar tu impacto
            ambiental, sigue estos pasos:
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card
              number={1}
              title="Crea tu Cuenta Universitaria"
              description="Regístrate utilizando tu correo institucional para acceder a la plataforma."
            />
            <Card
              number={2}
              title="Completa tu Perfil"
              description="Ingresa tu información académica para que tus puntos se registren correctamente."
            />
            <Card
              number={3}
              title="Confirma tu Correo"
              description="Verifica tu correo electrónico para activar completamente tu cuenta."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <Card
              number={4}
              title="¡Empieza a Reciclar!"
              description="Una vez activa tu cuenta, podrás registrar depósitos y contribuir al medio ambiente."
            />
          </div>

          {/* Proceso de Depósito */}
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Proceso de Depósito de Reciclaje
          </h2>

          <p className="text-gray-600 mb-8">
            Una vez registrado, contribuir es fácil. Así es como puedes
            registrar tus materiales reciclables:
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <Card
              number={1}
              title="Prepara tus Materiales"
              description="Clasifica tus residuos según las categorías permitidas por el programa."
            />
            <Card
              number={2}
              title="Dirígete a un Green Core"
              description="Ubica la estación de reciclaje más cercana en el campus universitario."
            />
            <Card
              number={3}
              title="Pesa y Registra tu Depósito"
              description="Usa la báscula del Green Core y la aplicación para registrar el material."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <Card
              number={4}
              title="Acumula tus Puntos"
              description="Tus puntos se añadirán automáticamente según el tipo y peso del material."
            />
            <Card
              number={5}
              title="Consulta tu Historial"
              description="Revisa todos tus depósitos, puntos acumulados y horas obtenidas."
            />
          </div>

          {/* CTA */}
          <div className="bg-green-700 text-white rounded-xl p-10 text-center">
            <h3 className="text-2xl font-bold mb-3">
              ¿Listo para unirte?
            </h3>

            <p className="mb-6">
              Comienza hoy mismo tu viaje con Green Core y haz la diferencia.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/registro"
                className="bg-white text-green-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
              >
                Registrarse Ahora
              </Link>

              <Link
                to="/objetivo"
                className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition"
              >
                Conoce Más del Objetivo
              </Link>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}