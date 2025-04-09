import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Produto } from '../types/Produto'
const cartSlice = createSlice({
  name: 'cart',
  initialState: [] as Produto[],
  reducers: {
    addToCart: (state, action: PayloadAction<Produto>) => {
      const exists = state.find((item) => item.id === action.payload.id)
      if (!exists) {
        state.push(action.payload)
      }
    }
  }
})

export const { addToCart } = cartSlice.actions
export default cartSlice.reducer
