import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router";
import HomeLayoutContainer from "./containers/HomeLayoutContainer/HomeLayoutContainer.jsx";
import PostLayoutContainer from "./containers/PostLayoutContainer/PostLayoutContainer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomeLayoutContainer />} />
          <Route path="post"  element={<PostLayoutContainer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
