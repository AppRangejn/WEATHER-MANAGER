import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  WEATHER_API_URL,
  API_KEY,
  WEATHER,
  GEOCODING_API_URL,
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
      const geoUrl = GEOCODING_API_URL;
      geoUrl.searchParams.set("q", city);
      geoUrl.searchParams.set("limit", "1");
      geoUrl.searchParams.set("appid", API_KEY);
      const response = await fetch(geoUrl);
      if (response.status >= 400) {
        throw new Error(
          `Cannot add contact. Error status is ${response.status}`,
        );
      }
      const geoData = await response.json();

      if (!geoData.length) {
        throw new Error(`Місто "${city}" не знайдено`);
      }
      console.log(geoData);
      const url = WEATHER_API_URL;
      url.searchParams.set("lat", geoData[0].lat);
      url.searchParams.set("lon", geoData[0].lon);
      url.searchParams.set("units", "metric");
      url.searchParams.set("lang", "ua");
      url.searchParams.set("appid", API_KEY);

      const finalResponse = await fetch(url);
      const weatherData = await response.json();

      if (finalResponse.status >= 400) {
        throw new Error(
          `Cannot add contact. Error status is ${response.status}`,
        );
      }
      console.log(weatherData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const setError = (state, action) => {
  state.isFetching = false;
  state.error = action.payload;
};

const setFetching = (state) => {
  state.isFetching = true;
  state.error = null;
};

const weatherSlice = createSlice({
  name: WEATHER,
  reducers: {
    clearWeather(state) {
      state.weather = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getWeather.pending, setFetching);
    builder.addCase(getWeather.fulfilled, (state, { payload }) => {
      state.isFetching = false;
      state.error = null;
      state.weather = payload;
    });
    builder.addCase(getWeather.rejected, setError);
  },
});

export const { clearWeather } = weatherSlice.actions;

export default weatherSlice;
