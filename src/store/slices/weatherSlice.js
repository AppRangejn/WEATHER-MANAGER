import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import {
  WEATHER_API_URL,
  WEATHER_5_DAY_API_URL,
  API_KEY,
} from "../../constants/constants";

const initialState = {
  weatherData: null,
  forecastData: null,
  chartMode: "forecast",
  loading: false,
  error: null,
};

export const getWeatherForToday = createAsyncThunk(
  "weather/getWeatherForToday",
  async function (city, { rejectWithValue }) {
    try {
      const response = await axios.get(
        `${WEATHER_API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const getWeatherforFiveDays = createAsyncThunk(
  "weather/getWeatherforFiveDays",
  async function (city, { rejectWithValue }) {
    try {
      const response = await axios.get(
        `${WEATHER_5_DAY_API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      return response.data;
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
  name: "weather",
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
