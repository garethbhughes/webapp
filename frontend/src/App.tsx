import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import { Welcome } from './pages/Welcome'
import { Greeting } from './pages/Greeting'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/greeting" element={<Greeting />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
