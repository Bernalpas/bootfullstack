
// Importamos los componentes a utilizar
import './css/App.css'
import Navegacion from './componentes/Navegacion.jsx'
import Footer from './componentes/Footer.jsx'
import Titulo from './componentes/Titulo.jsx'
import Estados from './componentes/Estados.jsx'
import Personajes from './componentes/Personajes.jsx'
import AxiosPersonajes from './componentes/AxiosPersonajes.jsx'

function App() {
  

  return (
    <>

      <Navegacion />

      <Titulo />

      <Estados />

      <Personajes />
      <AxiosPersonajes />


      <Footer />
    </>
  )
}

export default App
