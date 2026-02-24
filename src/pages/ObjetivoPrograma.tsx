import { CheckCircle, BarChart3, UserPlus, List } from "lucide-react";

export default function ObjetivoPrograma() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* NAVBAR */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-green-700 font-bold text-xl">Green Core</h1>

          <nav className="hidden md:flex gap-8 text-gray-700">
            <a href="#">Home</a>
            <a href="#">Objetivo</a>
            <a href="#">Funcionamiento</a>
            <a href="#">Rankings</a>
          </nav>

          <div className="flex gap-4">
            <button className="text-gray-600">Iniciar Sesión</button>
            <button className="bg-green-700 text-white px-4 py-2 rounded-lg">
              Registrarse
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="py-16 text-center px-6">
        <h2 className="text-4xl font-bold text-green-800 mb-6">
          Transformando la Universidad a través del Reciclaje
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600">
          Green Core es una iniciativa que busca fomentar la cultura del reciclaje
          y la sostenibilidad dentro de la comunidad académica.
        </p>
      </section>

      {/* MISIÓN Y VISIÓN */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-6 py-16">
        <div>
          <h3 className="text-2xl font-bold mb-6 text-center md:text-left">
            Nuestra Misión y Visión
          </h3>

          <h4 className="text-green-700 font-semibold mb-2">Misión</h4>
          <p className="text-gray-600 mb-6">
            Impulsar una gestión de residuos responsable y activa dentro del campus universitario.
          </p>

          <h4 className="text-green-700 font-semibold mb-2">Visión</h4>
          <p className="text-gray-600">
            Convertirnos en un referente de sostenibilidad a nivel educativo.
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1604186838309-c6715f0d7e6a"
            alt="Reciclaje"
            className="rounded-xl shadow-md w-full max-w-md"
          />
        </div>
      </section>

      {/* OBJETIVOS CLAVE */}
      <section className="bg-gray-200 py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Objetivos Clave del Programa
        </h3>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            "Reducir la huella de carbono de la universidad.",
            "Fomentar la participación activa universitaria.",
            "Educar sobre economía circular.",
            "Incentivar con sistema de puntos.",
            "Establecer alianzas locales.",
            "Generar datos y reportes transparentes."
          ].map((item, index) => (
            <div key={index} className="flex gap-3 items-start">
              <CheckCircle className="text-green-700 mt-1" size={20} />
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NUESTRO IMPACTO */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-6 py-16">
        <div>
          <img
            src="https://images.unsplash.com/photo-1528323273322-d81458248d40"
            alt="Impacto"
            className="rounded-xl shadow-md"
          />
        </div>

        <div>
          <h3 className="text-3xl font-bold mb-6">Nuestro Impacto</h3>
          <p className="text-gray-600 mb-4">
            Cada kilogramo reciclado contribuye directamente a la reducción de residuos
            y ahorro de recursos naturales.
          </p>
          <p className="text-gray-600">
            Pequeños actos multiplicados por una comunidad generan grandes cambios.
          </p>
        </div>
      </section>

      {/* EXPLORA MÁS */}
      <section className="bg-gray-100 py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Explora Más
        </h3>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <List className="mx-auto text-green-700 mb-4" size={30} />
            <h4 className="font-semibold mb-4">Funcionamiento del Sistema</h4>
            <button className="bg-green-700 text-white px-6 py-2 rounded-lg">
              Más Información
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <BarChart3 className="mx-auto text-green-700 mb-4" size={30} />
            <h4 className="font-semibold mb-4">Rankings Públicos</h4>
            <button className="bg-green-700 text-white px-6 py-2 rounded-lg">
              Ver Rankings
            </button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <UserPlus className="mx-auto text-green-700 mb-4" size={30} />
            <h4 className="font-semibold mb-4">Únete al Programa</h4>
            <button className="bg-green-700 text-white px-6 py-2 rounded-lg">
              Registrarse
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-10 border-t">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 px-6 text-gray-600">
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
            <h4 className="font-bold mb-2">Participa</h4>
            <p>Rankings</p>
            <p>Iniciar Sesión</p>
            <p>Registrarse</p>
          </div>

          <div>
            <h4 className="font-bold mb-2">Contacto</h4>
            <p>Universidad Verde</p>
            <p>info@ecopuntos.edu</p>
          </div>
        </div>

        <div className="text-center text-gray-400 mt-8">
          © 2026 Green Core. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}