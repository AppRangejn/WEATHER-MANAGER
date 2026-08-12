import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { WEATHER_API, API_KEY } from "../../constants/constants";

const initialWeatherState = {
  temperature: "",
  windSpeed: "",
  humidity: "",
};

const initialState = {};

