

const Navegacion = () => {
  
  return (
    <>
          <nav className="navbar sm:navbar-expand bg-1 fg-2">
            <div className="container-fluid">
        <a className="navbar-brand">Navbar</a>
        <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" aria-hidden="true"></span>
        </button>
        <dialog className="drawer drawer-end" id="navbarNav" aria-labelledby="navbarNavLabel">
          <div className="drawer-header">
            <h5 className="drawer-title" id="navbarNavLabel">Menu</h5>
            <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
          </div>
          <div className="drawer-body">
            <ul className="nav justify-content-center">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Active</a>
              </li>
              <li className="nav-item">
                <a class="nav-link" href="#">Link</a>
              </li>
              <li className="nav-item">
                <a 
                  className="nav-link" 
                  href="https://www.educacionit.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  >
                    Educación IT
                  </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true">Disabled</a>
              </li>
            </ul>
          </div>
        </dialog>
      </div>
    </nav>
    </>
  )
}

export default Navegacion
