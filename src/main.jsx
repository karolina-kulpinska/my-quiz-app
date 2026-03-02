import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"
import { ThemeProvider } from "styled-components"
import App from "./App"
import { theme } from "./theme"
import { GlobalStyle } from "./GlobalStyle"
import { store, persistor } from "./store"
import { AdProvider } from "./context/AdContext"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider theme={theme}>
          <AdProvider>
            <GlobalStyle />
            <App />
          </AdProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  </React.StrictMode>
)