import CardProduto from './CardProduto'
import { produtos } from '../data/produtos'

function Produtos() {
  return (
    <section id="produtos" className="secao">
      <div className="container">
        <h2>Nossos produtos</h2>
        <div className="grade">
          {produtos.map((produto) => (
            <CardProduto
              key={produto.id}
              icone={produto.icone}
              nome={produto.nome}
              descricao={produto.descricao}
              preco={produto.preco}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Produtos
