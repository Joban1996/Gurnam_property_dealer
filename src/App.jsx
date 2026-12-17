import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './home'
import './App.css'
import Properties from './components/properties'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App