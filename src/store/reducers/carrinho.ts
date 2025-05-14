import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Produto } from '../../App'

type CarrinhoState = {
  reduce(arg0: (acc: any, item: any) => any, arg1: number): unknown
  itens: Produto[]
}

const initialState: CarrinhoState = {
  itens: [],
  reduce: function (arg0: (acc: any, item: any) => any, arg1: number): unknown {
    throw new Error('Function not implemented.')
  }
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Produto>) => {
      const produto = action.payload
      if (state.itens.find((p) => p.id === produto.id)) {
        alert('Item já adicionado')
      } else {
        state.itens.push(produto)
      }
    }
  }
})

export const { adicionar } = carrinhoSlice.actions
export default carrinhoSlice.reducer
