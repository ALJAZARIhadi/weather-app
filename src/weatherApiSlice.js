import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const featchWeather = createAsyncThunk("weatherApi/featchWeather", async () => {
   console.log("calling fetch weather")
    const response = await axios
    .get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        lat:  36.8120,
        lon: 34.6389,
        units: "metric",
        appid: import.meta.env.VITE_WEATHER_API_KEY,
      },
      /* cancelToken: new axios.CancelToken((c) => {
        cancelAxios = c;
      }), */
    })

    console.log(response)

    const data = response.data;
    const number =Math.round(data.main.temp);
    const min =Math.round(data.main.temp_min);
    const max =Math.round(data.main.temp_max);
    const feelsLike =Math.round(data.main.feels_like);
    const windSpeed =Math.round(data.main.wind.speed * 3.6);
    const humidity =data.main.humidity;
    const description = data.weather?.[0]?.description ?? "";

    
     /*  setTemp({
        number: Math.round(data.main.temp),
        min: Math.round(data.main.temp_min),
        max: Math.round(data.main.temp_max),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6),
        description: data.weather?.[0]?.description ?? "",
        icon: data.weather?.[0]?.icon
          ? `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
          : "",
      }); */
    
    
});
const weatherApiSlice = createSlice({
  name: "weatherApi",

  initialState: {
    result: "empty",
  },
  reducers: {
    changeResult: (state, action) => {
      state.result = "changed";
    },
  },
});
export const { changeResult } = weatherApiSlice.actions;
export default weatherApiSlice.reducer;
