import Header from "./components/Header"
import Main from "./components/Main"
import Footer from "./components/Footer"
//Un componente siempre debe llevar la primera letra en MAYUSCULA
//el return solo puede devolver un solo valor
const App = () => {
  return (
    <>
      <Header/>
      <Main/>
      <Footer/>
    </>
  )
}

export default App
