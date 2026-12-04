import Cabecalho from './components/Cabecalho'
import Hero from './components/Hero'
import Produtos from './components/Produtos'
import Contato from './components/Contato'
import Rodape from './components/Rodape'

function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Hero />
        <Produtos />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}

export default App
