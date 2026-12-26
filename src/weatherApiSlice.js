import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const featchWeather = createAsyncThunk(
  "weatherApi/featchWeather",
  async (city, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            lat: city.lat,
            lon: city.lon,
            units: "metric",
            appid: import.meta.env.VITE_WEATHER_API_KEY,
          },
        }
      );

      const data = response.data;
      const iconCode = data.weather?.[0]?.icon ?? "";

      return {
        number: Math.round(data.main.temp),
        min: Math.round(data.main.temp_min),
        max: Math.round(data.main.temp_max),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6),
        description: data.weather?.[0]?.description ?? "",
        icon: iconCode
          ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
          : "",
      };
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Request failed";
      console.error("Weather API error:", msg);
      return rejectWithValue(msg);
    }
  }
);

const weatherApiSlice = createSlice({
  name: "weatherApi",
  initialState: {
    result: "empty",
    weather: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    changeResult: (state) => {
      state.result = "changed";
    },
  },
  extraReducers(builder) {
    builder
      .addCase(featchWeather.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(featchWeather.fulfilled, (state, action) => {
        state.isLoading = false;
        state.weather = action.payload;
      })
      .addCase(featchWeather.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error?.message;
      });
  },
});

export const { changeResult } = weatherApiSlice.actions;
export default weatherApiSlice.reducer;