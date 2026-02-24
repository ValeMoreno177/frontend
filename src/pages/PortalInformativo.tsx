import { Leaf, Recycle, Award, Globe, Lightbulb, Users } from "lucide-react";

export default function PortalInformativo() {
  return (
    <div className="bg-gray-100">

      {/* NAVBAR */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-green-700 font-bold text-xl">Green Core</h1>

          <nav className="hidden md:flex gap-8 text-gray-700">
            <a href="#" className="hover:text-green-600">Home</a>
            <a href="#" className="hover:text-green-600">Objetivo</a>
            <a href="#" className="hover:text-green-600">Funcionamiento</a>
            <a href="#" className="hover:text-green-600">Rankings</a>
          </nav>

          <div className="flex gap-4">
            <button className="text-gray-600 hover:text-green-600">
              Iniciar Sesión
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
              Registrarse
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative h-125 bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1')",
        }}
      >
        <div className="absolute inset-0 bg-green-900/70"></div>

        <div className="relative text-center max-w-3xl px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Transforma la Universidad, Recicla con Green Core
          </h2>
          <p className="mb-6 text-lg">
            Tu esfuerzo en el reciclaje genera puntos, que se convierten en
            horas de servicio social. ¡Únete al cambio!
          </p>

          <div className="flex justify-center gap-4">
            <button className="bg-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600">
              Únete Ahora
            </button>
            <button className="bg-white text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
              Conoce Más
            </button>
          </div>
        </div>
      </section>

      {/* OBJETIVO */}
      <section className="py-20 bg-gray-200 text-center">
        <h3 className="text-3xl font-bold mb-6">Nuestro Objetivo</h3>
        <Leaf className="mx-auto text-green-700 mb-6" size={50} />
        <p className="max-w-3xl mx-auto text-gray-700">
          Green Core Universitarios busca fomentar una cultura de reciclaje
          consciente y activa entre la comunidad estudiantil.
        </p>
      </section>

      {/* COMO FUNCIONA */}
      <section className="py-20 bg-gray-100">
        <h3 className="text-3xl font-bold text-center mb-12">
          ¿Cómo Funciona?
        </h3>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          {[
            { icon: <Recycle />, title: "Recicla tus Residuos" },
            { icon: <Leaf />, title: "Registra tu Depósito" },
            { icon: <Award />, title: "Acumula Puntos" },
            { icon: <Globe />, title: "Convierte en Servicio Social" },
            { icon: <Users />, title: "Compite en Rankings" },
            { icon: <Lightbulb />, title: "Impacto Real" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <div className="text-green-700 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
              <p className="text-gray-600 text-sm">
                Descripción breve del proceso dentro del sistema.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* IMPACTO */}
      <section className="py-20 bg-gray-200 text-center">
        <h3 className="text-3xl font-bold mb-12">
          Nuestro Impacto Ambiental
        </h3>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h4 className="text-2xl font-bold text-green-700">1500+ Kg</h4>
            <p className="text-gray-600">Material reciclado</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h4 className="text-2xl font-bold text-green-700">300+ Árboles</h4>
            <p className="text-gray-600">Preservados</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h4 className="text-2xl font-bold text-green-700">10000+ KWh</h4>
            <p className="text-gray-600">Energía ahorrada</p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-green-800 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">
          ¡Haz la diferencia, únete hoy!
        </h3>
        <button className="bg-blue-500 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600">
          Regístrate o Inicia Sesión
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6 text-gray-600">
          <div>
            <h4 className="font-bold text-green-700 mb-2">Green Core</h4>
            <p>Impulsando el reciclaje universitario.</p>
          </div>

          <div>
            <h4 className="font-bold mb-2">Información</h4>
            <p>Home</p>
            <p>Objetivo</p>
            <p>Funcionamiento</p>
          </div>

          <div>
            <h4 className="font-bold mb-2">Contacto</h4>
            <p>Universidad Verde</p>
            <p>info@greencore.edu</p>
          </div>
        </div>

        <div className="text-center text-gray-400 mt-8">
          © 2026 Green Core. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}