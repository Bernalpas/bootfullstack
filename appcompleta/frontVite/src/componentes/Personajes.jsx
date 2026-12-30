import { useState } from 'react'


const Personajes = () => {

  const [personaje, setPersonaje] = useState([])


  // Esta función consumirá datos de una API Externa con fetch nativo
  const ageregarPersonajes = async () => {
    
    try {
      const response = await fetch('https://rickandmortyapi.com/api/character')
      const data = await response.json()
      setPersonaje(data.results)
      console.log(personaje)
    } catch (error) {
      console.log(error)
    }
  }


  return(
    <>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md text-center"
        type="button"
        onClick={() => {
          ageregarPersonajes()
        }}
        > Agregar Personajes
        </button>
    </>
  )
}

export default Personajes