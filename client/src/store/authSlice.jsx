import {createSlice} from '@reduxjs/toolkit';

const initialState = {
   user: null,
   token: null,
}

// actions related to login, authorisation checked here, it's related to redux
export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login:(state, action) => {
            state.user = action.payload.others
            // state.user = action.payload
            console.log('action.payload ',action.payload);
            console.log('state.user ',state.user);

            state.token = action.payload.token
        },
        register:(state, action) => {
            state.user = action.payload.others
            state.token = action.payload.token
        },
        logout: (state) => {
            state.user = null
            state.token = null
            localStorage.clear()
        },
       
    }
})

export const {login, register, logout} = authSlice.actions;

export default authSlice.reducers;

// store is composed of several slices, 
// each slice contain specific login (auth slice for auth)
// or cart slice for cart logic 



// export const counterSlice = createSlice({
//     name: 'counter',
//     initialState: {counterValue:0},
//     reducers:{
//         increment: (state) => {state.counterValue++},
//         decrement: (state) => {state.counterValue--},
//         add: (state, action) => {state.counterValue+=Number(action.payload)},
//         substract: (state, action) => {state.counterValue-=Number(action.payload)}

//     }
// });

// export const counterActions = counterSlice.actions;
// // export counterSlice;

// export const privacySlice = createSlice({
//     name: 'privacy',
//     initialState: false,
//     reducers:{
//         toggle: (state)=>{return state = !state;}
//     }
// })

// export const privacyActions = privacySlice.actions;
// // export privacySlice;