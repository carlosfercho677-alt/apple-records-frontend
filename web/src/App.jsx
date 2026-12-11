import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Catalogo from './Catalogo.jsx'
import DetalleAlbum from './DetalleAlbum.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/albums/:id" element={<DetalleAlbum />} />
      </Routes>
    </BrowserRouter>
  )
}