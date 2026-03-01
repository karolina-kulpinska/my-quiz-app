import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./features/Home";
import CategoryPage from "./features/CategoryPage";
import Quiz from "./features/Quiz";
import Result from "./features/Result";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </HashRouter>
  );
}

export default App;