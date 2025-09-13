import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tests: [
    { name: "Complete Blood Count (CBC)", tests: 20, discount: 20, actual: 799 },
    { name: "Lipid Profile Test", tests: 12, discount: 20, actual: 1499 },
    { name: "Liver Function Test (LFT)", tests: 15, discount: 20, actual: 1799 },
    { name: "Kidney Function Test (KFT)", tests: 10, discount: 20, actual: 1599 },
    { name: "Thyroid Profile Test", tests: 7, discount: 20, actual: 1199 },
    { name: "Vitamin D Test", tests: 1, discount: 20, actual: 999 },
    { name: "Diabetes Screening (HbA1c)", tests: 1, discount: 20, actual: 749 },
    { name: "Iron Studies Test", tests: 8, discount: 20, actual: 1399 },
    { name: "Electrolyte Panel", tests: 5, discount: 20, actual: 1199 },
    { name: "ESR (Erythrocyte Sedimentation Rate)", tests: 1, discount: 20, actual: 349 },
  ],
};

const labTestSlice = createSlice({
  name: "labTests",
  initialState,
  reducers: {},
});

export const selectLabTests = (state) => state.labTests.tests;
export default labTestSlice.reducer;
