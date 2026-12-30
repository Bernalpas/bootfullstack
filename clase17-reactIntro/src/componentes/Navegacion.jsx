

const saludar = `Buenas, estamos en React desde Educación IT `

//estilos inline para los buttons
const estilosButton = {
  color: "white",
  backgroundColor: "green",
  width: "100px",
  height: "50px",
}

// Función para el button de Borrar
const borrar = () => {
  alert("Click en borrar")
}


function Navegacion (props){
  return(
    <nav>
      <h1>Navegacion</h1>
      <h2>{saludar}</h2>
      <p>Nombre: {props.nombre}</p>
      <p>Apellido: {props.apellido}</p>

      <button 
        style={estilosButton}
        onClick={() => alert("Click en comprar")}>
        Comprar
      </button>

      <button 
        style={estilosButton}
        onClick={borrar}>
        Borrar
      </button>
    </nav>
  )
}

export default Navegacion


/* 

  Eventos nativos

<h1 id="pepe">Navegacion</h1>

const pepe = document.getElementById("pepe")

pepe.style.color = "red"
pepe.addEventListener("click", () => {
  console.log("Click en pepe")
})
 */
