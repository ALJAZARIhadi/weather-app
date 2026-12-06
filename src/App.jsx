import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
//React
import { useEffect ,useState } from "react";
//MUI components
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

//External Libraries
import axios from "axios";
const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

let cancelAxios = null ;

function App() {
  const [ temp ,setTemp] = useState(null);
  useEffect(() => {
    axios
      .get("https://api.openweathermap.org/data/2.5/weather?lat=33.5102&lon=36.2913&appid=f8aad0f04900965c0deea1e353268e2c", {
        params: {
          postId: 5,
        },
        cancelToken: new axios.CancelToken((c) => {
          cancelAxios = c;
        }),
      })
      .then((response) => {
        const responesTemp = Math.round(response.data.main.temp -272.15);
        setTemp(responesTemp)
        console.log(temp);
      })
      .catch((error) => {
        console.error(error);
      });
      return () => {
        console.log("canceling");
        cancelAxios();
      }
  }, []);
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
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
              dir="rtl"
              style={{
                width: "100%",
                background: "#1C345B5C",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0 11px 1px rgba(0,0,0,05)",
              }}
            >
              {/*Content */}
              <div>
                {/*City and Time*/}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                  }}
                  dir="rtl"
                >
                  <Typography
                    variant="h2"
                    style={{ marginRight: "20px", fontWeight: "600" }}
                  >
                    حلب
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    الثلاثاء 21-06-1448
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
                    <div>
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        {temp}
                      </Typography>

                      {/*TODO: TEMP Image*/}
                    </div>
                    {/*TEMP ===*/}

                    <Typography variant="h6">Broken Clouds</Typography>
                    {/*MIN AND MAX */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-around",
                      }}
                    >
                      <h5>الصغرى: 30 </h5>
                      <h5 style={{ marginRight: "5px", marginLeft: "5px" }}>
                        |
                      </h5>
                      <h5>الكبرى: 35 </h5>
                    </div>
                  </div>
                  {/*degree and description=== */}

                  <CloudIcon style={{ fontSize: "200px", color: "white" }} />
                </div>
                {/*Continer of degree and description  + cloud icon ====*/}
              </div>
              {/*====Content===*/}
            </div>
            {/*===CARD===*/}

            {/* translation continer */}
            <div
              dir="rtl"
              style={{ display: "flex", justifyContent: "end", width: "100%" }}
            >
              <Button style={{ color: "white" }} variant="text">
                English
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
