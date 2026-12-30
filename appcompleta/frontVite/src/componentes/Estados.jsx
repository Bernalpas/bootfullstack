import { useState } from 'react'


const Estados = () => {

/*   
  => Variables en JS Nativo
  let personaje = document.getElementById('personaje')
  personaje.innerHTML = 'Pepe' 
  personaje.innerHTML = 'Juan'
  */

  // En React utilizamos estados para actualizar el DOM
  // useState() es una función que nos permite crear estados en React
  // El primer parámetro es el estado inicial
  // El segundo parámetro es una función que nos permite actualizar el estado
  // Esta es la estructura de la desestructuración de arrays del useState()
  const [personaje, setPersonaje] = useState('Pepe')

// useState sin desestructuración
const estado = useState(15)
const edad = estado[0]
const setEdad = estado[1]

  return (
    <>
      <h1 className="text-center text-3xl font-bold text-1">
        Soy el componente Personajes: {personaje} con {edad} años.
      </h1>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md text-center"
        type="button"
        onClick={() => {
          setPersonaje('Juan')
          setEdad(25)
        }}
        > Cambiar Nombre 
      </button>
    </>
  )
}

export default Estados