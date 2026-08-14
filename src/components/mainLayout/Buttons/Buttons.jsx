import "./Buttons.css";
//import { useEffect } from "react";
import { useDispatch /*useSelector*/ } from "react-redux";
import {
  getWeatherForToday,
  getWeatherforFiveDays,
} from "../../../store/slices/weatherSlice";
import { sortTemperatureForFiveDays } from "../../../sort/sortWeather";

export const WeatherButtons = () => {
  const dispatch = useDispatch();

  const handleGetWeather = async (city) => {
    try {
      const weatherData = await dispatch(getWeatherForToday(city)).unwrap();

      console.log("Температура:", weatherData.main.temp);
      console.log("Вітер:", weatherData.wind.speed);
      console.log("Хмарність:", weatherData.clouds.all);
      console.log("Вологість:", weatherData.main.humidity);
      console.log("Видимість:", weatherData.visibility);
      console.log("Схід сонця:", weatherData.sys.sunrise);
      console.log("Захід сонця:", weatherData.sys.sunset);
      console.log("Широта:", weatherData.coord.lat);
      console.log("Довгота:", weatherData.coord.lon);
    } catch (error) {
      console.error("Помилка отримання погоди:", error);
    }
  };

  const handleGetForecast = async (city) => {
    try {
      const data = await dispatch(getWeatherforFiveDays(city)).unwrap();
      const temperatures = sortTemperatureForFiveDays(data.list);

      console.log("Температура на 5 днів:", temperatures);
    } catch (error) {
      console.error("Помилка отримання прогнозу:", error);
    }
  };

  return (
    <div className="buttons-container">
      <button onClick={() => handleGetWeather("Zaporizhzhia")}>
        Zaporizhzhia
      </button>
      <button onClick={() => handleGetForecast("Zaporizhzhia")}>
        Zaporizhzhia for 5 days
      </button>
    </div>
  );
};
export default WeatherButtons;
