import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { WEATHER_API } from "../../constants/constants";

const initialWeatherState = {
  temperature: "",
  windSpeed: "",
  humidity: "",
};

const initialState = {};
