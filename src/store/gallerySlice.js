import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  images: [
    "https://assets.pharmeasy.in/web-assets/about_us/sneakpeek_01.2.jpeg",
    "https://assets.pharmeasy.in/web-assets/about_us/sneakpeek_02.2.jpeg",
    "https://assets.pharmeasy.in/web-assets/about_us/sneakpeek_03.2.jpeg",
    "https://assets.pharmeasy.in/web-assets/about_us/sneakpeek_04.2.jpeg",
    "https://assets.pharmeasy.in/web-assets/about_us/sneakpeek_05.2.jpeg"
  ],
  currentIndex: 0,
  direction: 0,
};

const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {
    nextImage: (state) => {
      state.direction = 1;
      state.currentIndex = (state.currentIndex + 1) % state.images.length;
    },
    prevImage: (state) => {
      state.direction = -1;
      state.currentIndex =
        (state.currentIndex - 1 + state.images.length) % state.images.length;
    },
    setImageIndex: (state, action) => {
      state.direction = action.payload > state.currentIndex ? 1 : -1;
      state.currentIndex = action.payload;
    },
  },
});

export const { nextImage, prevImage, setImageIndex } = gallerySlice.actions;
export default gallerySlice.reducer;
