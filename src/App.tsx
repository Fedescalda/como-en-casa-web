import { CartProvider } from './cart'
import { CARTA, MENU_DEL_DIA, NEGOCIO, PROMOS } from './data'

// Etapa 1: esqueleto con los datos conectados. Las secciones llegan en la etapa 2.
export default function App() {
  return (
    <CartProvider>
      <main className="mx-auto max-w-xl p-6">
        <h1 className="text-3xl font-bold">{NEGOCIO.nombre}</h1>
        <p>Menú del día: {MENU_DEL_DIA.nombre}</p>
        <p>Categorías: {CARTA.map((c) => c.nombre).join(', ')}</p>
        <p>Promos cargadas: {PROMOS.length}</p>
      </main>
    </CartProvider>
  )
}
