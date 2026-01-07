import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import HomeLayoutContainer from "./containers/HomeLayoutContainer/HomeLayoutContainer";
import PostLayoutContainer from "./containers/PostLayoutContainer/PostLayoutContainer";
import { Outlet } from "react-router";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <>
        <h1>This is App Layout</h1>
        <p>This is paragraph in App Layout</p>
        <Outlet />
      </>
    </>
  );
}

export default App;
