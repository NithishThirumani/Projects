import axios from "axios";

const API_KEY = "a06380f6";

const BASE_URL = "https://www.omdbapi.com/";

export const fetchMovies = async (movieName) => {
  try {

    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: movieName,
      },
    });

    return response.data;

  } catch (error) {

    console.log(error);

  }
};