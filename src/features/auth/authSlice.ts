import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// En Redux solo va el token. Quién es el usuario lo dice la API (/me)
type AuthState = {
  token: string | null;
};

const initialState: AuthState = {
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loggedIn: (state, action: PayloadAction<string>) => ({ ...state, token: action.payload }),
    loggedOut: (state) => ({ ...state, token: null }),
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;
export default authSlice.reducer;
