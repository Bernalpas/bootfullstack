

const miEstilo = {
  fontFamily: 'Arial, sans-serif'
}

const titulo = 'Hola React!! estamos sumando data en el Footer'


// Componente Footer
function Footer(){
  return(
    <footer>
      <h1 
        id="title" 
        style={{color: 'red', ...miEstilo}}
        > 
          {titulo} 
      </h1>
      
    </footer>
  )
}


// exportamos el componente
export default Footer;