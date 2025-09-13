import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "./wishlistSlice";
import heroReducer from "./heroSlice";
import galleryReducer from "./gallerySlice"
import contactReducer from "./contactSlice"
import labTestReducer from "./labTestSlice";
export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
    hero: heroReducer,
    gallery: galleryReducer,
    contact: contactReducer,
    labTests: labTestReducer,
  },
});
