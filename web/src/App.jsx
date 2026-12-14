import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Catalogo from './Catalogo.jsx'
import DetalleAlbum from './DetalleAlbum.jsx'
import MenuFormatos from './MenuFormatos.jsx'
import PaginaFormato from './PaginaFormato.jsx'
import CrearAlbum from './CrearAlbum.jsx'
import EditarAlbum from './EditarAlbum.jsx'
import PaginaEdicion from './PaginaEdicion.jsx'
import './fondos.css'

function Pantalla({ fondo, children }) {
  return (
    <div className="pantalla" data-fondo={fondo}>
      <div>{children}</div>
      <div className="paso-de-cebra" aria-hidden="true" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <MenuFormatos />
      <Routes>
        <Route path="/" element={<Pantalla fondo="catalogo"><Catalogo /></Pantalla>} />
        <Route path="/formatos/:id" element={<Pantalla fondo="formato"><PaginaFormato /></Pantalla>} />
        <Route path="/albums/nuevo" element={<Pantalla fondo="nuevo"><CrearAlbum /></Pantalla>} />
        <Route path="/albums/:id" element={<Pantalla fondo="detalle"><DetalleAlbum /></Pantalla>} />
        <Route path="/albums/:id/editar" element={<Pantalla fondo="editar"><EditarAlbum /></Pantalla>} />
        <Route path="/albums/:id/ediciones/nueva" element={
          <Pantalla fondo="nueva-edicion"><PaginaEdicion /></Pantalla>
        } />
        <Route path="/albums/:id/ediciones/:edicionId/editar" element={
          <Pantalla fondo="editar-edicion"><PaginaEdicion /></Pantalla>
        } />
      </Routes>
    </BrowserRouter>
  )
}
