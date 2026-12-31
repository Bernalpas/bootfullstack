import { useState } from 'react'

//Hook de useEffect: permite consumir datos de una API Externa previo a renderizar el componente
import { useEffect } from 'react'


const Personajes = () => {

  const [personaje, setPersonaje] = useState([])


  // Esta función consumirá datos de una API Externa con fetch nativo
  const agregarPersonajes = async () => {
    
    try {
      const response = await fetch('https://rickandmortyapi.com/api/character')
      const data = await response.json()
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
        > Agregar Personajes
        </button>

        {/* Mostrar Personajes en la pantalla en una lista */}
        <ol>
          {
          personaje.map((item) => { /* Recorremos el arreglo de personajes y lo mostramos en la pantalla */
            return (
              <li key={item.id}> {/* Cada personaje tiene un id único, lo utilizamos como clave para renderizarlo en la pantalla */}
                <img src={item.image} /> 
                <p>{item.name}</p>
            </li>
          )
        })}
        </ol>
    </>
  )
}

export default Personajes