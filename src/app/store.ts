import {configureStore} from "@reduxjs/toolkit";
import balance from "../features/account/balanceSlice.js";
import quote from "../features/quot/quoteSlice.js";

export const store = configureStore({
    reducer: {
        balance, quote
    },
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
