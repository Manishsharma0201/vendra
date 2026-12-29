import { createSlice } from '@reduxjs/toolkit'

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    selectedProduct: null,
    detailsStatus: 'idle',
    detailsError: null,
  },
  reducers: {},
})

export default productsSlice.reducer
