import './styles/App.css'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <main className='w-full'>
      <Navbar />
      <Home />
      <Footer />
    </main>
  )
}

export default App
