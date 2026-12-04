function CardProduto({ icone, nome, descricao, preco }) {
  return (
    <article className="card">
      <span className="card__icone" aria-hidden="true">{icone}</span>
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <strong className="card__preco">
        {preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
      </strong>
    </article>
  )
}

export default CardProduto
