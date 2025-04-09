import { useDispatch, useSelector } from 'react-redux'
import Header from './components/Header'
import Produtos from './containers/Produtos'
import { GlobalStyle } from './styles'
import { useGetProdutosQuery } from './api/apiSlice'
import { RootState } from './app/store'
import { Produto } from './types/Produto'
import { addToCart } from './slices/cartSlice'
import { toggleFavorite } from './slices/favoritesSlice'

function App() {
  const dispatch = useDispatch()
  const carrinho = useSelector((state: RootState) => state.cart)
  const favoritos = useSelector((state: RootState) => state.favorites)
  const { data: produtos = [], isLoading } = useGetProdutosQuery()

  function adicionarAoCarrinho(produto: Produto) {
    if (carrinho.find((p) => p.id === produto.id)) {
      alert('Item já adicionado')
    } else {
      dispatch(addToCart(produto))
    }
  }

  function favoritar(produto: Produto) {
    dispatch(toggleFavorite(produto))
  }

  if (isLoading) {
    return <p>Carregando produtos...</p>
  }

  return (
    <>
      <GlobalStyle />
      <div className="container">
        <Header favoritos={favoritos} itensNoCarrinho={carrinho} />
        <Produtos
          produtos={produtos}
          favoritos={favoritos}
          favoritar={favoritar}
          adicionarAoCarrinho={adicionarAoCarrinho}
        />
      </div>
    </>
  )
}

export default App
