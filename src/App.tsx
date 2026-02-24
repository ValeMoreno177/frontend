import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"

// Públicas
import Funcionamiento from "./pages/Funcionamiento"
import PortalInformativo from "./pages/PortalInformativo"
import ObjetivoPrograma from "./pages/ObjetivoPrograma"
import RankinsPublicos from "./pages/RankinsPublicos"
import RegistroAlumno from "./pages/RegistroAlumno"
import Login from "./pages/Login"

// Alumno
import PerfilAlumno from "./pages/PerfilAlumno"
import RegistrarDeposito from "./pages/RegistrarDeposito"
import HistorialDepositos from "./pages/HistorialDepositos"

// Tutor
import TutorAlumnoEstadisticas from "./pages/TutorAlumnoEstadisticas"
import TutorMateriales from "./pages/TutorMateriales"

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard"
import AdminUsuarios from "./pages/admin/AdminUsuarios"
import AdminMateriales from "./pages/admin/AdminMateriales"
import AdminDepositos from "./pages/admin/AdminDepositos"
import AdminEstadisticas from "./pages/admin/AdminEstadisticas"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌍 Públicas */}
        <Route path="/" element={<Funcionamiento />} />
        <Route path="/portal" element={<PortalInformativo />} />
        <Route path="/objetivo" element={<ObjetivoPrograma />} />
        <Route path="/rankings" element={<RankinsPublicos />} />
        <Route path="/registro" element={<RegistroAlumno />} />
        <Route path="/login" element={<Login />} />

        {/* 🔒 Rutas con Layout */}
        <Route element={<Layout />}>

          {/* 👤 Alumno */}
          <Route path="/alumno/perfil" element={<PerfilAlumno />} />
          <Route path="/alumno/deposito" element={<RegistrarDeposito />} />
          <Route path="/alumno/historial" element={<HistorialDepositos />} />

          {/* 👨‍🏫 Tutor */}
          <Route path="/tutor/alumno" element={<TutorAlumnoEstadisticas />} />
          <Route path="/tutor/materiales" element={<TutorMateriales />} />

          {/* 👨‍💼 Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/usuarios" element={<AdminUsuarios />} />
          <Route path="/admin/materiales" element={<AdminMateriales />} />
          <Route path="/admin/depositos" element={<AdminDepositos />} />
          <Route path="/admin/estadisticas" element={<AdminEstadisticas />} />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App