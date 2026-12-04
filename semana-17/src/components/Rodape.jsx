const anoAtual = new Date().getFullYear()

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <p>© {anoAtual} Café Aurora. Cafeteria fictícia criada para fins acadêmicos.</p>
      </div>
    </footer>
  )
}

export default Rodape
