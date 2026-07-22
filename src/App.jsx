import NavBar from './components/NavBar.jsx'
import Carousel from './components/Carousel.jsx'
import Card from './components/Card.jsx'
import './App.css'
function App() {
  return (
    <div className="bg-secondary min-vh-100">
      <header>
        
      </header>
      <main>
      <NavBar />
      <div className="container mt-5">
        <div className="row">
          <div className="col-lg-6">
            <Carousel />
          </div>
          <div className="col-lg-6">
            <Card />
          </div>
        </div>
      </div>
        
        
       
        
      </main>
    </div>
  )
}

export default App
