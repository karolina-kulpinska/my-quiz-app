import { combineReducers } from "@reduxjs/toolkit"
import homeReducer from "./features/Home/homeSlice"

const rootReducer = combineReducers({
  home: homeReducer,
})

export default rootReducer