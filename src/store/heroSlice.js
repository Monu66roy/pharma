import { createSlice } from "@reduxjs/toolkit";
import data from "../data/data.json"; // using your same JSON file

const initialState = {
  slides: data.slides,
  floatingDecorations: data.floatingDecorations,
  features: data.features,
  imageCards2: data.imageCards2,
  ProductData: data.ProductData,
  specialoffer:data.specialoffer,
};

const heroSlice = createSlice({
  name: "hero",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.ProductData = action.payload;
    },
  },
});

export const { setProducts } = heroSlice.actions;
export default heroSlice.reducer;
