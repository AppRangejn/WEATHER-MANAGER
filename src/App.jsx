import { useState } from "react";
import "./App.css";

import { clearWeather, getWeather } from "./store/slices/weatherSlice";
import { useDispatch } from "react-redux";
import Buttons from "./components/mainLayout/buttons";
function App() {
  return (
    <>
      <Buttons />
    </>
  );
}

export default App;
