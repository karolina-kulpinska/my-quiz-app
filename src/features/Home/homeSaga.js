import { takeLatest, put, delay } from "redux-saga/effects"
import { fetchQuizzes, fetchQuizzesSuccess, fetchQuizzesError } from "./homeSlice.js"
import { categoriesData } from "./Categories/categoriesData"

function* fetchQuizzesHandler() {
  try {
    yield delay(1000); 
    yield put(fetchQuizzesSuccess(categoriesData));
  } catch (error) {
    yield put(fetchQuizzesError());
  }
}

export function* homeSaga() {
  yield takeLatest(fetchQuizzes.type, fetchQuizzesHandler);
}