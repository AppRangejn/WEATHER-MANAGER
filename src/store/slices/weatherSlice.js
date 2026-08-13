import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  WEATHER_API_URL,
  API_KEY,
  WEATHER,
  // GEOCODING_API_URL,
  WEATHER_5_DAY_API_URL,
} from "../../constants/constants";

const initialState = {
  weather: null,
  isFetching: false,
  error: null,
};

export const getWeather = createAsyncThunk(
  `${WEATHER}/getWeather`,
  async (city, { rejectWithValue }) => {
    try {
      // const geoUrl = new URL(GEOCODING_API_URL);
      // geoUrl.searchParams.set("q", city);
      // geoUrl.searchParams.set("limit", "1");
      // geoUrl.searchParams.set("appid", API_KEY);

      // const response = await fetch(geoUrl);

      // if (!response.ok) {
      //   throw new Error(`Помилка геокодингу. Статус: ${response.status}`);
      // }

      // const geoData = await response.json();

      // if (!geoData.length) {
      //   throw new Error(`Місто "${city}" не знайдено`);
      // }

      const weatherUrl = new URL(WEATHER_API_URL);
      weatherUrl.searchParams.set("q", city);
      weatherUrl.searchParams.set("units", "metric");
      weatherUrl.searchParams.set("lang", "ua");
      weatherUrl.searchParams.set("appid", API_KEY);

      const finalResponse = await fetch(weatherUrl);

      if (!finalResponse.ok) {
        throw new Error(
          `Помилка отримання погоди. Статус: ${finalResponse.status}`,
        );
      }

      const weatherData = await finalResponse.json();

      return weatherData;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const getFiveDayWeather = createAsyncThunk(
  `${WEATHER}/getFiveDayWeather`,
  async (city, { rejectWithValue }) => {
    try {
      // const geoUrl = new URL(GEOCODING_API_URL);
      // geoUrl.searchParams.set("q", city);
      // geoUrl.searchParams.set("limit", "1");
      // geoUrl.searchParams.set("appid", API_KEY);

      // const response = await fetch(geoUrl);

      // if (!response.ok) {
      //   throw new Error(`Помилка геокодингу. Статус: ${response.status}`);
      // }

      // const geoData = await response.json();

      // if (!geoData.length) {
      //   throw new Error(`Місто "${city}" не знайдено`);
      // }

      const weatherUrl = new URL(WEATHER_5_DAY_API_URL);
      weatherUrl.searchParams.set("q", city);
      weatherUrl.searchParams.set("units", "metric");
      weatherUrl.searchParams.set("lang", "ua");
      weatherUrl.searchParams.set("appid", API_KEY);

      const finalResponse = await fetch(weatherUrl);

      if (!finalResponse.ok) {
        throw new Error(
          `Помилка отримання погоди. Статус: ${finalResponse.status}`,
        );
      }

      const weatherData = await finalResponse.json();

      return weatherData;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const weatherSlice = createSlice({
  name: WEATHER,
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getWeather.pending, (state) => {
        state.isFetching = true;
        state.error = null;
      })
      .addCase(getWeather.fulfilled, (state, { payload }) => {
        state.isFetching = false;
        state.error = null;
        state.weather = payload;
      })
      .addCase(getWeather.rejected, (state, action) => {
        state.isFetching = false;
        state.error = action.payload;
      });
  },
});

export default weatherSlice.reducer;
