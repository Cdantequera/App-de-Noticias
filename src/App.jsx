import './App.css'
import{Routes,Route} from 'react-router-dom'
import Header from './Components/Header/Header'
import SectionPrincipal from './Components/SectionPrincipal/SectionPrincipal'
import SectionGeek from './Components/SectionGeek/SectionGeek'
import SectionDeportes from './Components/SectionDeportes/SectionDeportes'
import SectionDestacados from './Components/SectionDestacados/SectionDestacados'
import Footer from './Components/Footer/Footer'

function App() {
  return (
    <>
    <Header/>
    <main>
    <SectionPrincipal/>
    <SectionGeek/>
    <SectionDeportes/>
    <SectionDestacados/>
    </main>
    <Footer/>

    </>
  )
}

export default App
