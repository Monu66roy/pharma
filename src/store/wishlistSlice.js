import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [
      {
        id: 1,
        product: "COSRX BHA Blackhead Power Liquid 100ml",
        price: 2900,
        qty: 1,
        description:
          "An exfoliating liquid with BHA that removes blackheads and keeps pores clear.",
        image:
          "https://beautellomv.com/cdn/shop/files/Cosrx-BHA-Blackhead-power-liquid-price-in-BD.jpg?v=1721892916&width=2048",
      },
      {
        id: 2,
        product: "The Moms Co. Natural Baby Powder 200gm",
        price: 800,
        qty: 1,
        description:
          "Talc-free baby powder made with natural ingredients for soft and rash-free skin.",
        image:
          "https://m.media-amazon.com/images/I/311L06qzlqL._AC_SS250_.jpg",
      },
      {
        id: 3,
        product: "La Roche-Posay Effaclar Duo (+) 40ml",
        price: 3200,
        qty: 1,
        description:
          "Dual-action acne treatment cream that reduces spots and prevents breakouts.",
        image:
          "https://life-cdn.lifepharmacy.com/images/products/137786-3-1024x1024.jpg",
      },
      {
        id: 4,
        product: "La Roche-Posay Effaclar Duo (+) 40ml",
        price: 3200,
        qty: 1,
        description:
          "Dual-action acne treatment cream that reduces spots and prevents breakouts.",
        image:
          "https://life-cdn.lifepharmacy.com/images/products/137786-3-1024x1024.jpg",
      },
      {
        id: 5,
        product: "La Roche-Posay Effaclar Duo (+) 40ml",
        price: 3200,
        qty: 1,
        description:
          "Dual-action acne treatment cream that reduces spots and prevents breakouts.",
        image:
          "https://life-cdn.lifepharmacy.com/images/products/137786-3-1024x1024.jpg",
      },
    ],
    sortConfig: { key: null, direction: "asc" },
  },
  reducers: {
    removeItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    addToCart: (state, action) => {
      alert("Added to Cart: " + action.payload.product);
    },
    sortBy: (state, action) => {
      const { key } = action.payload;
      let direction = "asc";
      if (state.sortConfig.key === key && state.sortConfig.direction === "asc") {
        direction = "desc";
      }
      state.sortConfig = { key, direction };

      state.items.sort((a, b) => {
        if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
        if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
        return 0;
      });
    },
  },
});

export const { removeItem, addToCart, sortBy } = wishlistSlice.actions;
export default wishlistSlice.reducer;
