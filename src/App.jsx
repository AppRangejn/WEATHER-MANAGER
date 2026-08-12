import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";

import { clearWeather, getWeather } from "./store/slices/weatherSlice";
import { useDispatch } from "react-redux";
function App() {
  const [cityName, setCityName] = useState("");

  const dispatch = useDispatch();

  function onInputChange(event) {
    const { value } = event.target;
    setCityName(value);
  }

  function onClick() {
    dispatch(getWeather(cityName));
  }
  return (
    <>
      <input name="input" type="text" onChange={onInputChange} />
      <button onClick={onClick}>Search</button>
    </>
  );
}

export default App;
