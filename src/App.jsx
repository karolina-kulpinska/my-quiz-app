import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import Home from "./features/Home";
import CategoryPage from "./features/CategoryPage";
import SubcategoryPage from "./features/SubcategoryPage";
import CustomQuizPage from "./features/CustomQuiz";
import ProgressPage from "./features/Progress";
import Quiz from "./features/Quiz";
import Result from "./features/Result";

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/category/:id/:subKey" element={<SubcategoryPage />} />
        <Route path="/custom-quiz" element={<CustomQuizPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </HashRouter>
  );
}

export default App;