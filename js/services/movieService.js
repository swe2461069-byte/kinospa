import { DATA_MODE, LOCAL_MOVIES_URL, API_MOVIES_URL } from "../config.js";

let movieCache = null;

export async function getMovies() {
  if (movieCache) {
    return movieCache;
  }
  const url = DATA_MODE === "api" ? API_MOVIES_URL : LOCAL_MOVIES_URL;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to load movies data");
  }
  const data = await response.json();
  movieCache = data;
  return data;
}
