import { configureStore } from "@reduxjs/toolkit"
import createSagaMiddleware from "redux-saga"
import { persistStore, persistReducer, createTransform } from "redux-persist"
import storage from "redux-persist/lib/storage"
import rootReducer from "./rootReducer"
import rootSaga from "./rootSaga"

const sagaMiddleware = createSagaMiddleware()

const homeTransform = createTransform(
  (inboundState) => {
    if (inboundState && typeof inboundState === 'object') {
      return { ...inboundState, currentQuiz: [] }
    }
    return inboundState
  },
  (outboundState) => {
    if (outboundState && typeof outboundState === 'object') {
      const { currentQuiz, ...rest } = outboundState
      return rest
    }
    return outboundState
  },
  { whitelist: ['home'] }
)

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["home"],
  transforms: [homeTransform],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(sagaMiddleware),
})

export const persistor = persistStore(store)

sagaMiddleware.run(rootSaga)