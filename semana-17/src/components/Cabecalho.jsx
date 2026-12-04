import { useState } from 'react'

const links = [
  { id: 'inicio', texto: 'Início' },
  { id: 'produtos', texto: 'Produtos' },
  { id: 'contato', texto: 'Contato' },
]

function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <header className="cabecalho">
      <div className="container cabecalho__conteudo">
        <a href="#inicio" className="logo">Café Aurora</a>

        <button
          type="button"
          className="menu-botao"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? 'Fechar' : 'Menu'}
        </button>

        <nav id="menu-principal" className={menuAberto ? 'menu menu--aberto' : 'menu'}>
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={() => setMenuAberto(false)}>
              {link.texto}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
