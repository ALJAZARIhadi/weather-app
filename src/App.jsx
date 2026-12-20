import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
// React
import { useEffect, useState } from "react";
// MUI components
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
// External Libraries
import "./i18n";
import axios from "axios";
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";
//For the cities menu
import { CITIES } from "./data/cities";

//redux import
import {useSelector , useDispatch} from "react-redux";
import {changeResult} from "./weatherApiSlice"

import dayjs from "dayjs";
import "dayjs/locale/ar";

moment.locale("ar");
const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

let cancelAxios = null;

function App() {
  //Redux code
  const dispatch = useDispatch();
  const result =useSelector((state) =>{
    console.log("The state is ", state)
    return state.result;  
  })
  // ===== STATES ========
  const [selectedCity, setSelectedCity] = useState(CITIES[3]);
  const [locale, setLocale] = useState("ar");
  const { t, i18n } = useTranslation();
  const [dateAndTime, setDateAndTime] = useState("");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: "",
    feelsLike: null,
    humidity: null,
    windSpeed: null,
  });
  const direction = locale == "ar" ? "rtl" : "ltr";
  const updateDateTime = () => {
    setDateAndTime(dayjs().locale(locale).format("dddd D MMMM YYYY"));
  };
  // ===== EVENT HANDLERS ======
  function changeLanguageClick() {
    if (locale == "en") {
      setLocale("ar");
      i18n.changeLanguage("ar");
      setDateAndTime(dayjs().locale("ar").format("dddd D MMMM YYYY"));
    } else {
      setLocale("en");
      i18n.changeLanguage("en");
      setDateAndTime(dayjs().locale("en").format("dddd D MMMM YYYY"));
    }
  }

  function handleCityChange(event) {
    const nextCity = CITIES.find((city) => city.id === event.target.value);
    console.log("handle city change click");
    if (nextCity) {
      setSelectedCity(nextCity);
    }
  }
  useEffect(() => {
    updateDateTime();
    dispatch(changeResult());
    axios
      .get("https://api.openweathermap.org/data/2.5/weather", {
        params: {
          lat: selectedCity.lat,
          lon: selectedCity.lon,
          units: "metric",
          appid: import.meta.env.VITE_WEATHER_API_KEY,
        },
        cancelToken: new axios.CancelToken((c) => {
          cancelAxios = c;
        }),
      })
      .then((response) => {
        const data = response.data;
        setTemp({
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
        });
      })
      .catch((error) => {
        if (axios.isCancel(error)) return;
        console.error(error);
      });

    return () => {
      if (cancelAxios) cancelAxios();
    };
  }, [selectedCity]);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="md">
          {/*Content Container */}
          <div
            style={{
              width: "100%",
              height: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            {/*Form for the cities */}
            <FormControl
              size="small"
              dir={direction}
              sx={{
                minWidth: 220,
                mb: 2,
                alignSelf: direction === "rtl" ? "flex-start" : "flex-end",
                "& .MuiInputLabel-root": {
                  color: "rgba(255, 255, 255, 0.78)",
                  "&.Mui-focused": {
                    color: "#ffffff",
                  },
                },
                "& .MuiOutlinedInput-root": {
                  color: "#ffffff",
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "12px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(255, 255, 255, 0.25)",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(255, 255, 255, 0.55)",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#ffffff",
                    borderWidth: "1.5px",
                  },
                  "& .MuiSelect-icon": {
                    color: "rgba(255, 255, 255, 0.85)",
                  },
                },
              }}
            >
              <InputLabel id="city-select-label">{t("Select city")}</InputLabel>
              <Select
                labelId="city-select-label"
                value={selectedCity.id}
                label={t("Select city")}
                onChange={handleCityChange}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      mt: 0.5,
                      backgroundColor: "#162a33",
                      color: "#ffffff",
                      border: "1px solid rgba(255, 255, 255, 0.18)",
                      borderRadius: "12px",
                      backdropFilter: "blur(12px)",
                      "& .MuiMenuItem-root": {
                        "&:hover": {
                          backgroundColor: "rgba(255, 255, 255, 0.12)",
                        },
                        "&.Mui-selected": {
                          backgroundColor: "rgba(255, 255, 255, 0.2)",
                          "&:hover": {
                            backgroundColor: "rgba(255, 255, 255, 0.26)",
                          },
                        },
                      },
                    },
                  },
                }}
              >
                {CITIES.map((city) => (
                  <MenuItem key={city.id} value={city.id}>
                    {t(city.id)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {/*Form for the cities  =========*/}
            {/*CARD*/}
            <div
              dir={direction}
              style={{
                width: "100%",
                background: "rgba(255, 255, 255, 0.12)",
                backdropFilter: "blur(10px)",
                color: "white",
                padding: "16px",
                borderRadius: "15px",
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
              }}
            >
              {/*Content */}
              <div>
                {/*City and Time*/}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "space-around",
                  }}
                  dir={direction}
                >
                  <Typography
                    variant="h2"
                    style={{ marginRight: "20px", fontWeight: "600" }}
                  >
                    {t(selectedCity.id)}
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    {dateAndTime}
                  </Typography>
                </div>
                {/*===City and Time===*/}
                <hr />

                {/*Continer of degree and description  + cloud icon*/}
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  <div>
                    {/*TEMP*/}
                    <div
                      dir={direction}
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        {temp.number}
                      </Typography>

                      {temp.icon && (
                        <img src={temp.icon} alt="icon of weather" />
                      )}
                    </div>
                    {/*TEMP ===*/}

                    <Typography variant="h6">{t(temp.description)}</Typography>
                    {/*MIN AND MAX */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-around",
                      }}
                    >
                      <h5>
                        {t("Min")}: {temp.min}{" "}
                      </h5>

                      <h5>
                        {t("Max")}: {temp.max}{" "}
                      </h5>
                    </div>
                  </div>
                  {/*degree and description=== */}
                  <div>
                    <h2>{t("Exstra informations")}</h2>
                    <h5>
                      {t("Feels like")}:{" "}
                      {temp.feelsLike !== null ? `${temp.feelsLike}°` : "--"}
                    </h5>
                    <h5>
                      {t("Humidity")}:{" "}
                      {temp.humidity !== null ? `${temp.humidity}%` : "--"}
                    </h5>
                    <h5>
                      {t("Wind speed")}:{" "}
                      {temp.windSpeed !== null
                        ? `${temp.windSpeed} ${t("km/h")}`
                        : "--"}
                    </h5>
                  </div>
                  <CloudIcon style={{ fontSize: "200px", color: "white" }} />
                </div>
                {/*Continer of degree and description  + cloud icon ====*/}
              </div>
              {/*====Content===*/}
            </div>
            {/*===CARD===*/}

            {/* translation continer */}
            <div
              dir={direction}
              style={{ display: "flex", justifyContent: "end", width: "100%" }}
            >
              <Button
                style={{ color: "white" }}
                variant="text"
                onClick={changeLanguageClick}
              >
                {locale == "ar" ? "ENGLISH" : "عربي"}
              </Button>
            </div>
          </div>

          {/*Content Container ===end */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
