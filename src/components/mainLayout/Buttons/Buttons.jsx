import "./Buttons.css";
import { useDispatch } from "react-redux";
import {
  getWeatherForToday,
  getWeatherforFiveDays,
} from "../../../store/slices/weatherSlice";
import { useState } from "react";

export const WeatherButtons = () => {
  const dispatch = useDispatch();

  const [city, setCity] = useState("");

  const handleGetWeather = () => {
    if (!city.trim()) return;
    dispatch(getWeatherForToday(city));
    dispatch(getWeatherforFiveDays(city));
  };

  function onInputChange(e) {
    const { value } = e.target;
    setCity(value);
  }

  return (
    <div className="buttons-container">
      <input type="text" onChange={onInputChange} />
      <button onClick={handleGetWeather}>Submit</button>
    </div>
  );
};
export default WeatherButtons;
