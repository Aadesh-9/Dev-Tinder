import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: {
    users: null,
    nextPage: 1,
    hasMore: true,
  },
  reducers: {
    addFeed: (state, action) => {
      state.users = [...(state.users || []), ...action.payload];
      state.nextPage += 1;
      state.hasMore = action.payload.length === 10;
    },
    removeUserFromFeed: (state, action) => {
      if (state.users) {
        state.users = state.users.filter((user) => user._id !== action.payload);
      }
    },
    removeFeed: () => {
      return {
        users: null,
        nextPage: 1,
        hasMore: true,
      };
    },
  },
});

export const { addFeed, removeUserFromFeed ,removeFeed } = feedSlice.actions;
export default feedSlice.reducer;
