const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const statusText = document.getElementById("status");
const weatherContent = document.getElementById("weather-content");
const forecastContainer = document.getElementById("forecast");

const weatherCodes = {
  0: ["Cerah", "☀️"],
  1: ["Cerah berawan", "🌤️"],
  2: ["Berawan sebagian", "⛅"],
  3: ["Mendung", "☁️"],
  45: ["Kabut", "🌫️"],
  48: ["Kabut tebal", "🌫️"],
  51: ["Gerimis ringan", "🌦️"],
  53: ["Gerimis", "🌦️"],
  55: ["Gerimis lebat", "🌧️"],
  61: ["Hujan ringan", "🌦️"],
  63: ["Hujan sedang", "🌧️"],
  65: ["Hujan lebat", "🌧️"],
  71: ["Salju ringan", "🌨️"],
  73: ["Salju sedang", "🌨️"],
  75: ["Salju lebat", "❄️"],
  80: ["Hujan lokal", "🌦️"],
  81: ["Hujan lokal sedang", "🌧️"],
  82: ["Hujan lokal lebat", "⛈️"],
  95: ["Badai petir", "⛈️"],
  96: ["Badai petir dan hujan es", "⛈️"],
  99: ["Badai petir kuat", "⛈️"]
};

function getWeatherInfo(code) {
  return weatherCodes[code] || ["Kondisi tidak diketahui", "🌡️"];
}

function formatDay(dateString, index) {
  if (index === 0) return "Hari ini";
  return new Intl.DateTimeFormat("id-ID", { weekday: "short" }).format(new Date(`${dateString}T00:00:00`));
}

async function getWeather(city) {
  if (!city.trim()) {
    statusText.textContent = "Masukkan nama kota terlebih dahulu.";
    return;
  }

  searchButton.disabled = true;
  searchButton.textContent = "Memuat...";
  statusText.textContent = "Sedang mencari lokasi dan mengambil data cuaca...";
  weatherContent.classList.add("hidden");

  try {
    // 1. Cari koordinat kota melalui Geocoding API.
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=id&format=json`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) throw new Error("Gagal menghubungi layanan pencarian lokasi.");
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("Kota tidak ditemukan. Coba periksa ejaan nama kota.");
    }

    const place = geoData.results[0];

    // 2. Ambil cuaca saat ini dan prakiraan 5 hari.
    const params = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min",
      forecast_days: "5",
      timezone: "auto"
    });
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!weatherResponse.ok) throw new Error("Gagal mengambil data cuaca.");
    const data = await weatherResponse.json();

    renderWeather(place, data);
    statusText.textContent = "Data berhasil diperbarui.";
    weatherContent.classList.remove("hidden");
  } catch (error) {
    statusText.textContent = error.message || "Terjadi kesalahan. Silakan coba lagi.";
    forecastContainer.innerHTML = '<p class="col-span-full rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-400">Data prakiraan belum tersedia.</p>';
  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Cari Cuaca";
  }
}

function renderWeather(place, data) {
  const current = data.current;
  const [description, icon] = getWeatherInfo(current.weather_code);
  const region = [place.admin1, place.country].filter(Boolean).join(", ");

  document.getElementById("location-name").textContent = `${place.name}${region ? `, ${region}` : ""}`;
  document.getElementById("current-date").textContent = new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  }).format(new Date(`${current.time.slice(0, 10)}T00:00:00`));
  document.getElementById("weather-icon").textContent = icon;
  document.getElementById("temperature").textContent = Math.round(current.temperature_2m);
  document.getElementById("weather-description").textContent = description;
  document.getElementById("feels-like").textContent = Math.round(current.apparent_temperature);
  document.getElementById("humidity").textContent = current.relative_humidity_2m;
  document.getElementById("wind").textContent = Math.round(current.wind_speed_10m);
  document.getElementById("rain").textContent = Number(current.precipitation).toFixed(1);

  forecastContainer.innerHTML = "";
  data.daily.time.forEach((date, index) => {
    const [dayDescription, dayIcon] = getWeatherInfo(data.daily.weather_code[index]);
    const card = document.createElement("article");
    card.className = "rounded-2xl border border-white/10 bg-white/5 p-4 text-center transition hover:-translate-y-1 hover:bg-white/10";
    card.innerHTML = `
      <p class="text-sm font-semibold text-slate-300">${formatDay(date, index)}</p>
      <p class="my-3 text-4xl" aria-hidden="true">${dayIcon}</p>
      <p class="text-xs text-slate-400">${dayDescription}</p>
      <p class="mt-3 text-lg font-bold">${Math.round(data.daily.temperature_2m_max[index])}° <span class="font-medium text-slate-400">${Math.round(data.daily.temperature_2m_min[index])}°</span></p>
    `;
    forecastContainer.appendChild(card);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  getWeather(cityInput.value);
});

// Tampilkan cuaca Tanjung Pinang saat website pertama kali dibuka.
getWeather("Tanjung Pinang");
