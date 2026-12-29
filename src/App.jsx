import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PlanProvider } from './context/PlanContext.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import Muscles from './pages/Muscles.jsx'
import MuscleDetail from './pages/MuscleDetail.jsx'
import Organs from './pages/Organs.jsx'
import OrganDetail from './pages/OrganDetail.jsx'
import Pains from './pages/Pains.jsx'
import PainDetail from './pages/PainDetail.jsx'
import Exercises from './pages/Exercises.jsx'
import ExerciseDetail from './pages/ExerciseDetail.jsx'
import Library from './pages/Library.jsx'
import Plan from './pages/Plan.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <PlanProvider>
        <ScrollManager />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/muscles" element={<Muscles />} />
            <Route path="/muscle/:id" element={<MuscleDetail />} />
            <Route path="/organs" element={<Organs />} />
            <Route path="/organ/:id" element={<OrganDetail />} />
            <Route path="/pains" element={<Pains />} />
            <Route path="/pain/:id" element={<PainDetail />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/exercise/:id" element={<ExerciseDetail />} />
            <Route path="/library" element={<Library />} />
            <Route path="/plan" element={<Plan />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </PlanProvider>
    </BrowserRouter>
  )
}
