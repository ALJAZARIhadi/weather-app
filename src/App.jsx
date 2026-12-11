import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
// React
import { useEffect, useState } from "react";
// MUI components
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

// External Libraries
import "./i18n";
import axios from "axios";
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";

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
  // ===== STATES ========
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
    setDateAndTime(dayjs().locale("ar").format("dddd D MMMM YYYY"));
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
  useEffect(() => {
    updateDateTime();

    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=33.5102&lon=36.2913&appid=f8aad0f04900965c0deea1e353268e2c",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        },
      )
      .then((response) => {
        const data = response.data;
        const responseTemp = Math.round(data.main.temp - 273.15);
        const min = Math.round(data.main.temp_min - 273.15);
        const max = Math.round(data.main.temp_max - 273.15);
        const feelsLike = Math.round(data.main.feels_like - 273.15);
        const humidity = data.main.humidity;
        const windSpeed = Math.round(data.wind.speed * 3.6);
        const description = data.weather?.[0]?.description ?? "";
        const responseIcon = data.weather?.[0]?.icon ?? "";
        console.log(response);
        setTemp({
          number: responseTemp,
          min,
          max,
          description,
          icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
          feelsLike,
          humidity,
          windSpeed,
        });
      })
      .catch((error) => {
        if (axios.isCancel(error)) {
          return;
        }
        console.error(error);
      });

    return () => {
      if (cancelAxios) {
        cancelAxios();
      }
    };
  }, []);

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
                    {t("Aleppo")}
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
