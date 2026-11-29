const STORAGE_KEY = "kinospa_favorites";

export function getFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

export function toggleFavorite(movieCode) {
  let favs = getFavorites();
  if (favs.includes(movieCode)) {
    favs = favs.filter((code) => code !== movieCode);
  } else {
    favs.push(movieCode);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
  return favs;
}

export function isFavorite(movieCode) {
  return getFavorites().includes(movieCode);
}
