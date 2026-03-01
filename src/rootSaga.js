import { all } from "redux-saga/effects"
import { homeSaga } from "./features/Home/homeSaga.js"

export default function* rootSaga() {
  yield all([
    homeSaga(),
  ])
}