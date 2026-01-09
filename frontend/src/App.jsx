import './App.css'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
function App() {

    return (
    <>
        <Navbar />
        <div className='flex items-center justify-center min-h-screen w-full'>
        <h1 className='text-9xl text-yellow-500'>Aurora-26</h1>
        </div>
        <Footer />
    </>
        

    )
}

export default App
