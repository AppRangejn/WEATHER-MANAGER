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

  const handleGetWeather = (e) => {
    e.preventDefault();

    if (!city.trim()) return;
    dispatch(getWeatherForToday(city));
    dispatch(getWeatherforFiveDays(city));
  };

  function onInputChange(e) {
    const { value } = e.target;
    setCity(value);
  }

  return (
    <form className="buttons-container" onSubmit={handleGetWeather}>
      <input type="text" value={city} onChange={onInputChange} />
      <button type="submit">Пошук</button>
    </form>
  );
};
export default WeatherButtons;
