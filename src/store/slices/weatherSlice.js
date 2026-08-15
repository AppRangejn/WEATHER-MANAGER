import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  WEATHER_API_URL,
  WEATHER_5_DAY_API_URL,
  API_KEY,
  WEATHER,
} from "../../constants/constants";

const initialState = {
  weatherData: null,
  forecastData: null,
  chartMode: "forecast",
  loading: false,
  error: null,
};

export const getWeatherForToday = createAsyncThunk(
  `${WEATHER}/getWeatherForToday`,
  async function (city, { rejectWithValue }) {
    try {
      const weatherUrl = new URL(WEATHER_API_URL);
      weatherUrl.searchParams.set("q", city);
      weatherUrl.searchParams.set("units", "metric");
      weatherUrl.searchParams.set("lang", "ua");
      weatherUrl.searchParams.set("appid", API_KEY);

      const response = await fetch(weatherUrl);
      if (!response.ok) {
        throw new Error(`Помилка отримання погоди. Статус: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const getWeatherforFiveDays = createAsyncThunk(
  `${WEATHER}/getWeatherforFiveDays`,
  async function (city, { rejectWithValue }) {
    try {
      const weatherUrl = new URL(WEATHER_5_DAY_API_URL);
      weatherUrl.searchParams.set("q", city);
      weatherUrl.searchParams.set("units", "metric");
      weatherUrl.searchParams.set("lang", "ua");
      weatherUrl.searchParams.set("appid", API_KEY);

      const response = await fetch(weatherUrl);
      if (!response.ok) {
        throw new Error(`Помилка отримання погоди. Статус: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const setError = (state, action) => {
  state.error = action.payload;
  state.loading = false;
};

const setLoading = (state) => {
  state.loading = true;
  state.error = null;
};

const weatherSlice = createSlice({
  name: `${WEATHER}`,
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(getWeatherForToday.fulfilled, (state, { payload }) => {
      state.weatherData = payload;
      state.loading = false;
      state.error = null;
    });
    builder.addCase(getWeatherForToday.rejected, setError);
    builder.addCase(getWeatherForToday.pending, setLoading);

    builder.addCase(getWeatherforFiveDays.fulfilled, (state, { payload }) => {
      state.forecastData = payload;
      state.loading = false;
      state.error = null;
    });
    builder.addCase(getWeatherforFiveDays.rejected, setError);
    builder.addCase(getWeatherforFiveDays.pending, setLoading);
  },
});

const { reducer } = weatherSlice;
export default reducer;
