import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Catalogo from './Catalogo.jsx'
import DetalleAlbum from './DetalleAlbum.jsx'
import MenuFormatos from './MenuFormatos.jsx'
import PaginaFormato from './PaginaFormato.jsx'
import CrearAlbum from './CrearAlbum.jsx'
import EditarAlbum from './EditarAlbum.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <MenuFormatos />
      <Routes>
        <Route path="/albums/nuevo" element={<CrearAlbum />} />
        <Route path="/" element={<Catalogo />} />
        <Route path="/albums/:id" element={<DetalleAlbum />} />
        <Route path="/albums/:id/editar" element={<EditarAlbum />} />
        <Route path="/formatos/:id" element={<PaginaFormato />} />
      </Routes>
    </BrowserRouter>
  )
}