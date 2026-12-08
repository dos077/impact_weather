import getWeather from '@/apiHooks/getWeather';

describe('getWeather.js', () => {
  it('rejects search with no location', async () => {
    const weather = await getWeather();
    expect(weather.error).toBe('no search location');
    expect(!weather.current).toBeTruthy();
  });
  it('gets the current weather condition and forecast', async () => {
    const weather = await getWeather({ zip: 11223 });
    expect(!weather.error).toBeTruthy();
    expect(weather.location.city).toBe('Brooklyn');
    expect(weather.location.country).toBe('USA');
  });
});
