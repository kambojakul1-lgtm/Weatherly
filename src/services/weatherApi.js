const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL = "https://api.weatherapi.com/v1";

export const getWeather = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(
        city
      )}&days=7&aqi=no&alerts=no`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch weather data");
    }

    return await response.json();
  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};