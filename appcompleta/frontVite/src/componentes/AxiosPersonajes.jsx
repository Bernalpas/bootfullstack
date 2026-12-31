import { useState,useEffect } from 'react'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const estilos = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center',
  alignItems: 'stretch',
  gap: '20px',
  margin: '20px',
}



const AxiosPersonajes = () => {

  const [personaje, setPersonaje] = useState([])


  // Esta función consumirá datos de una API Externa con fetch nativo
  const agregarPersonajes = async () => {
    
    try {
      const { data } = await axios.get('https://rickandmortyapi.com/api/character')
      setPersonaje(data.results)
    } catch (error) {
      console.log(error)
    }
  }

  // Utilizamos useEffect para consumir los datos de la API Externa previo a renderizar el componente
  useEffect(()=>{ 
    if( personaje.length > 0 ){
      console.log(personaje)
    }
  }, [personaje])


  return(
    <>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md text-center"
        type="button"
        onClick={ agregarPersonajes }
        > Axios - Personajes
        </button>
        
        {/* Mostrar Personajes en la pantalla en Cards dispuestas en filas */}
        <div style={estilos}>
          { 
            personaje.map((item) => {
            return (
                <Card style={{ width: '18rem' }} key={item.id}>
                <Card.Img variant="top" src={item.image} />
                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>
                      <Card.Text>
                        Buenas, queridos de EducaciónIT, soy de la especie {item.species} 
                          - Soy un {item.status}
                      </Card.Text>
                    <Button variant="primary">Comprar</Button>
                  </Card.Body>
              </Card>
          )}
            )
          }
        </div>
  </>
  )}

export default AxiosPersonajes