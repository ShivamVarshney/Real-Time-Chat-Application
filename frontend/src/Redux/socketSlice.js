import { createSlice } from "@reduxjs/toolkit";

const socketSlice = createSlice({
    name: "socket",
    initialState: {
        connected: false,
        socketId: null,
    },
    reducers: {
        setSocketConnected: (state, action) => {
            state.connected = !!action.payload;
            state.socketId = action.payload || null;
        },
    },
});

export const { setSocketConnected } = socketSlice.actions;
export default socketSlice.reducer;