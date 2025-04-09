import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Produto } from '../types/Produto'

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [] as Produto[],
  reducers: {
    toggleFavorite: (state, action: PayloadAction<Produto>) => {
      const exists = state.find((item) => item.id === action.payload.id)
      if (exists) {
        return state.filter((item) => item.id !== action.payload.id)
      } else {
        state.push(action.payload)
      }
    }
  }
})

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer
