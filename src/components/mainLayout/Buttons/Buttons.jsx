import "./Buttons.css";
import { useDispatch } from "react-redux";
import {
  getWeatherForToday,
  getWeatherforFiveDays,
} from "../../../store/slices/weatherSlice";

export const WeatherButtons = () => {
  const dispatch = useDispatch();

  const handleGetWeather = async (city) => {
    try {
      await dispatch(getWeatherForToday(city)).unwrap();
      await dispatch(getWeatherforFiveDays(city)).unwrap();
    } catch (error) {
      console.error("Помилка отримання погоди:", error);
    }
  };

  return (
    <div className="buttons-container">
      <button onClick={() => handleGetWeather("New York")}>Zaporizhzhia</button>
    </div>
  );
};
export default WeatherButtons;
