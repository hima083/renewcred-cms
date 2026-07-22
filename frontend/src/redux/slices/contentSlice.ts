import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ContentState {
  contents: any[];
}

const initialState: ContentState = {
  contents: [],
};

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    setContents(state, action: PayloadAction<any[]>) {
      state.contents = action.payload;
    },
  },
});

export const { setContents } = contentSlice.actions;

export default contentSlice.reducer;