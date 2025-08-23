import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainMenu from './screens/MainMenu'
import ModeSelection from './screens/ModeSelection'
import ActiveCases from './screens/ActiveCases'
import Achievements from './screens/Achievements'
import ConsultationRoom from './screens/ConsultationRoom'
import PostGame from './screens/PostGame'
import DiagnosticTool from './screens/DiagnosticTool'
import HistoricalCases from './screens/HistoricalCases'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<MainMenu />} />
          <Route path="/mode-selection" element={<ModeSelection />} />
          <Route path="/active-cases" element={<ActiveCases />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/historical-cases" element={<HistoricalCases />} />
          <Route path="/case/:id" element={<ConsultationRoom />} />
          <Route path="/post/:id" element={<PostGame />} />
          <Route path="/diagnostic/:id" element={<DiagnosticTool />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App