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
import CircularProgress from "@mui/material/CircularProgress";
// External Libraries
import "./i18n";
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import "dayjs/locale/ar";
// Cities data
import { CITIES } from "./data/cities";
// Redux
import { useSelector, useDispatch } from "react-redux";
import { featchWeather } from "./weatherApiSlice";

moment.locale("ar");

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

function App() {
  // ========== Reducer and Redux =========
  const dispatch = useDispatch();
  const temp = useSelector((state) => state.weather.weather);
  const isLoading = useSelector((state) => state.weather.isLoading);
  const weatherError = useSelector((state) => state.weather.error);

  // ======= STATES ========
  const [selectedCity, setSelectedCity] = useState(CITIES[1]); // Aleppo افتراضياً
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem("app_locale") || "ar";
  });
  const { t, i18n } = useTranslation();
  const [dateAndTime, setDateAndTime] = useState("");

  const direction = locale === "ar" ? "rtl" : "ltr";

  const formatDate = (lang) => dayjs().locale(lang).format("dddd D MMMM YYYY");

  // ===== EVENT HANDLERS ======
  function changeLanguageClick() {
    if (locale === "en") {
      setLocale("ar");
      i18n.changeLanguage("ar");
      setDateAndTime(formatDate("ar"));
    } else {
      setLocale("en");
      i18n.changeLanguage("en");
      setDateAndTime(formatDate("en"));
    }
  }

  function handleCityChange(event) {
    const nextCity = CITIES.find((city) => city.id === event.target.value);
    if (nextCity) {
      setSelectedCity(nextCity);
    }
  }
  // =========== USE EFFECTS =========
  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    localStorage.setItem("app_locale", locale);
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;

    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [locale, i18n]);

  useEffect(() => {
    setDateAndTime(dayjs().locale(locale).format("dddd D MMMM YYYY"));
  }, [locale]);

  useEffect(() => {
    dispatch(featchWeather(selectedCity));
  }, [dispatch, selectedCity, locale]);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="md">
          {/* Content Container */}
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
            {/* Form for the cities */}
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

            {/* CARD */}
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
              {/* City and Time */}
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

              <hr />

              {/* Temperature, Details, Icon */}
              <div style={{ display: "flex", justifyContent: "space-around" }}>
                <div>
                  {/* TEMP */}
                  <div
                    dir={direction}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    {isLoading && (
                      <CircularProgress
                        aria-label="Loading…"
                        style={{ color: "white" }}
                      />
                    )}

                    <Typography variant="h1" style={{ textAlign: "right" }}>
                      {temp?.number ?? "--"}
                    </Typography>

                    {temp?.icon && (
                      <img src={temp.icon} alt="icon of weather" />
                    )}
                  </div>

                  <Typography variant="h6">
                    {weatherError ? weatherError : t(temp?.description ?? "")}
                  </Typography>

                  {/* MIN AND MAX */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-around",
                      gap: "16px",
                    }}
                  >
                    <h5>
                      {t("Min")}: {temp?.min ?? "--"}
                    </h5>
                    <h5>
                      {t("Max")}: {temp?.max ?? "--"}
                    </h5>
                  </div>
                </div>

                {/* EXTRA INFO */}
                <div>
                  <h2>{t("Exstra informations")}</h2>
                  <h5>
                    {t("Feels like")}:{" "}
                    {temp?.feelsLike !== undefined && temp?.feelsLike !== null
                      ? `${temp.feelsLike}°`
                      : "--"}
                  </h5>
                  <h5>
                    {t("Humidity")}:{" "}
                    {temp?.humidity !== undefined && temp?.humidity !== null
                      ? `${temp.humidity}%`
                      : "--"}
                  </h5>
                  <h5>
                    {t("Wind speed")}:{" "}
                    {temp?.windSpeed !== undefined && temp?.windSpeed !== null
                      ? `${temp.windSpeed} ${t("km/h")}`
                      : "--"}
                  </h5>
                </div>

                <CloudIcon style={{ fontSize: "200px", color: "white" }} />
              </div>
            </div>

            {/* Translation container */}
            <div
              dir={direction}
              style={{ display: "flex", justifyContent: "end", width: "100%" }}
            >
              <Button
                style={{ color: "white" }}
                variant="text"
                onClick={changeLanguageClick}
              >
                {locale === "ar" ? "ENGLISH" : "عربي"}
              </Button>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
