import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: {
    users: [],
  },
};

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.value.users.push(action.payload);
    },

    getUsers: (state, action) => {
      state.value.users = action.payload;
    },

    removeUser: (state, action) => {
      state.value.users = state.value.users.filter(
        (user) => user.uid !== action.payload
      );
    },
  },
});

export const { addUser, getUsers, removeUser } = userSlice.actions;
export default userSlice.reducer;
