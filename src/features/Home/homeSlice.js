import { createSlice } from '@reduxjs/toolkit'
import { englishData } from '../../data/english'

const homeSlice = createSlice({
  name: 'home',
  initialState: {
    categories: [],
    currentQuiz: [],
    quizMeta: { categoryLabel: '' },
    quizResults: [],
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
    setQuizMeta: (state, { payload: meta }) => {
      state.quizMeta = meta || { categoryLabel: '' }
    },
    addQuizResult: (state, { payload }) => {
      const result = {
        id: payload.id || Date.now().toString(),
        date: payload.date || new Date().toISOString(),
        score: payload.score,
        total: payload.total,
        percent: Math.round((payload.score / payload.total) * 100),
        categoryLabel: payload.categoryLabel || 'Quiz',
        history: payload.history || [],
      }
      state.quizResults = [result, ...(state.quizResults || [])].slice(0, 100)
    },
    clearQuizResults: (state) => {
      state.quizResults = []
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
  setQuizMeta,
  addQuizResult,
  clearQuizResults,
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
export const selectQuizMeta = (state) => selectHomeState(state).quizMeta || {}
export const selectQuizResults = (state) => selectHomeState(state).quizResults || []

export default homeSlice.reducer