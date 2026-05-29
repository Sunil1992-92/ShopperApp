import { Outlet } from "react-router-dom"

function App() {


  return (
    <>
      <header>
        <div className="d-flex justify-content-between p-3 bg-light">
          <div>
            <span className="bi bi-bag-fill text-primary fs-3 fw-bold"> I-Shop</span>
          </div> 
          <div>
          <span className="fs-3 fw-bold text-danger">Welcome To Shoping App</span>
        </div>
        </div>
        
         
      </header>
      <section className="mt-4">
          <Outlet />
      </section>
    </>
  )
}

export default App
