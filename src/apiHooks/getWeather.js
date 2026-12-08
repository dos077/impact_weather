const baseUrl = 'https://api.weatherapi.com/v1/forecast.json'

const mapHourData = ({
  time_epoch, temp_c, temp_f, is_day, condition, chance_of_rain, chance_of_snow, precip_mm, precip_in, humidity, wind_mph, wind_kph, wind_degree
}) => ({
  text: condition.text,
  time: new Date(time_epoch * 1000),
  c: Math.round(temp_c),
  f: Math.round(temp_f),
  isDay: is_day,
  mm: precip_mm,
  inch: precip_in,
  humidity: humidity,
  rainP: chance_of_rain,
  snowP: chance_of_snow,
  mph: wind_mph,
  kph: wind_kph,
  bearing: wind_degree,
})

const getWeather = async (location) => {
  if (!location) return { error: 'no search location' };
  const url = new URL(baseUrl)
  url.searchParams.set('key', process.env.VUE_APP_WEATHER_KEY)
  url.searchParams.set('aqi', 'no')
  url.searchParams.set('alerts', 'no')
  url.searchParams.set('days', '3')
  const {
    zip, city, lat, lon,
  } = location;
  if (zip) {
    url.searchParams.set('q', zip)
  } else if (city) {
    url.searchParams.set('q', city)
  } else if (lat && lon) {
    url.searchParams.set('q', `${lat},${lon}`)
  } else {
    return { error: 'invalid search location' }
  }
  const response = await fetch(url)
  const parsed = {}
  const rawData = await response.json();
  parsed.location = rawData.location
  const { current, forecast } = rawData
  const today = forecast.forecastday[0].day
  parsed.current = {
    time: new Date(current.last_updated_epoch * 1000),
    isDay: current.is_day > 0,
    text: current.condition.text,
    c: Math.round(current.temp_c),
    f: Math.round(current.temp_f),
    high: {
      c: Math.round(today.maxtemp_c),
      f: Math.round(today.maxtemp_f),
    },
    low: {
      c: Math.round(today.mintemp_c),
      f: Math.round(today.mintemp_f),
    },
    rainP: current.chance_of_rain,
    snowP: current.chance_of_snow,
    mm: current.precip_mm,
    inch: current.precip_in,
    humidity: current.humidity,
    mph: current.wind_mph,
    kph: current.wind_kph,
    bearing: current.wind_degree,
  }
  const now = Date.now() / 1000
  parsed.forecast = []
  forecast.forecastday.forEach((day, i) => {
    if (i > 0) parsed.forecast.push(...day.hour.map(mapHourData))
    else parsed.forecast.push(...day.hour.filter((e) => e.time_epoch > now).map(mapHourData))
  })
  return parsed
}

export default getWeather