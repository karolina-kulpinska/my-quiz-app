import { createSlice } from '@reduxjs/toolkit'
import { englishData } from '../../data/english'

const homeSlice = createSlice({
  name: 'home',
  initialState: {
    categories: [], 
    currentQuiz: [], 
    selectedCategory: null,
    loading: false,
    error: null,
  },
  reducers: {
    fetchQuizzes: (state) => {
      state.loading = true
      state.error = null
    },
    fetchQuizzesSuccess: (state, { payload: quizzes }) => {
      state.categories = quizzes
      state.loading = false
    },
    setQuizQuestions: (state, { payload: questions }) => {
      state.currentQuiz = questions
    },
    setEnglishQuiz: (state, { payload: subCategory }) => {
      if (englishData[subCategory]) {
        state.currentQuiz = englishData[subCategory]
      }
    },
    fetchQuizzesError: (state) => {
      state.loading = false
      state.error = true
    },
    selectCategory: (state, { payload: categoryId }) => {
      state.selectedCategory = categoryId
    },
  },
})

export const {
  fetchQuizzes,
  fetchQuizzesSuccess,
  setQuizQuestions,
  setEnglishQuiz,
  fetchQuizzesError,
  selectCategory,
} = homeSlice.actions

export const selectHomeState = (state) => state.home || {}
export const selectCategories = (state) => selectHomeState(state).categories || []
export const selectLoading = (state) => selectHomeState(state).loading
export const selectSelectedCategoryId = (state) =>
  selectHomeState(state).selectedCategory
export const selectCurrentQuiz = (state) => selectHomeState(state).currentQuiz || []

export default homeSlice.reducer