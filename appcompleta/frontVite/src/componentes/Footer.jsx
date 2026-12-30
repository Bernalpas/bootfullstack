
// Importamos el componente de Bootstrap que necesitaremos
import Container from 'react-bootstrap/Container'
import '../css/footer.css'

const miEstilo = {
  backgroundColor: 'white',
  color: 'black',
}

const Footer = () => {
    
  return (
      <Container>
        <footer style={miEstilo} className="bg-1 fg-2">
          <div className="container-fluid">
            <p className="text-center">Copyright &copy; 2026 - App Completa</p>
          </div>
        </footer>
      </Container>
  )
}

export default Footer