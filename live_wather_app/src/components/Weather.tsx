import React, { useEffect, useState } from "react";
import { BsGeoAlt } from "react-icons/bs";
import sunny from "../assets/images/sunny.jpg";
import rainy from "../assets/images/rainy.jpg";
import cloudy from "../assets/images/cloudy.jpg";
import snowy from "../assets/images/snowy.jpg";
import { Form, InputGroup } from "react-bootstrap";

interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    temp_min: number;
    temp_max: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  cod: number;
}
export const Weather = () => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [location, setLocation] = useState("");
  const [nodata, setNoData] = useState(false);
  const api_key = import.meta.env.VITE_WEATHER_API_KEY;
  const weatherimages: Record<string, string> = {
    Clear: sunny,
    Clouds: cloudy,
    Rain: rainy,
    Snow: snowy,
    Haze: cloudy,
    Mist: cloudy,
  };
  useEffect(() => {
    const defaultLoc = "Delhi";
    const defultFetch = async () => {
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${defaultLoc}&units=Metric&appid=${api_key}`;
        const response = await fetch(url);
        const searchData: WeatherData = await response.json();
        console.log(searchData);
        setData(searchData);
        setLocation("");
      } catch (error) {
        console.log(error);
      }
    };
    defultFetch();
  }, []);
  const search = async () => {
    if (!location.trim()) return;
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=Metric&appid=${api_key}`;
      const response = await fetch(url);
      const searchData: WeatherData = await response.json();
      console.log(searchData);
      if (searchData.cod != 200) {
        setNoData(true);
      } else {
        setData(searchData);
        setNoData(false);
        setLocation("");
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleInputchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e?.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key == "Enter") {
      search();
    }
  };
  const condition = data?.weather?.[0]?.main;
  const wimage = condition ? weatherimages[condition] : sunny;
  return (
    <>
      <div
        className={`weather-container ${data?.weather?.[0]?.main.toLowerCase() ?? "default"}`}
        style={{
          backgroundImage: `linear-gradient(
      rgba(0, 0, 0, 0.3),
      rgba(0, 0, 0, 0.3)
    ), url(${wimage})`,
        }}
      >
        <div>
          <h3>Skynova Weather App</h3>
        </div>
        <div>
          <span>
            <BsGeoAlt size={30} color="red" /> {data?.name}
          </span>
        </div>

        <div className="d-flex justify-content-center m-3">
          <InputGroup className="search-input">
            <Form.Control
              placeholder="Search location"
              value={location}
              onChange={handleInputchange}
              onKeyDown={handleKeyDown}
            />
            <InputGroup.Text>
              <i className="bi bi-search" onClick={search}></i>
            </InputGroup.Text>
          </InputGroup>
        </div>
        {nodata ? (
          <div>
            {" "}
            <span>No data found!🥲</span>
          </div>
        ) : (
          <>
            <div>{data ? `${data.weather?.[0]?.main}` : "--"}</div>
            <div className="temp">
              {data ? `${Math.floor(data?.main?.temp)}°C` : "--°C"}
            </div>
            <div className="day">
              <p>
                {new Date().toLocaleDateString("en-US", { weekday: "long" })}
              </p>
              <p>
                {new Date().toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="row justify-content-center g-2">
              <div className="col-auto">
                <div className="weather-box hum">
                  <div>Humidity</div>
                  <div>{data ? `${data?.main?.humidity} %` : "--"}</div>
                </div>
              </div>

              <div className="col-auto">
                <div className="weather-box wind">
                  <div>Wind</div>
                  <div> {data ? `${data?.wind?.speed} m/s` : "--"}</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};
