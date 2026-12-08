<template>
  <section>
    <period-block
      v-for="(period, index) in periods"
      :key="period.timeArr[0]"
      :period="period"
      :last="index === 0 ? undefined : periods[index - 1]"
      :serious="serious"
      :metric="metric"
      :isDay="isDay"
    />
  </section>
</template>

<script>
import PeriodBlock from './Period.vue';

const combineHours = (hours, metric) => {
  const timeArr = hours.map(h => h.time)
  const tempArr = metric ? hours.map(h => h.c) : hours.map(h => h.f)
  const windArr = metric ? hours.map(h => h.kph) : hours.map(h => h.mph)
  const bearings = hours.map(h => h.bearing)
  const textArr = hours.map(h => h.text)
  const rainP = Math.max(...hours.map(h => h.rainP))
  const snowP = Math.max(...hours.map(h => h.snowP))
  const precip = (metric ? hours.map(h => h.mm) : hours.map(h => h.inch))
    .reduce((a, b) => a + b)
  const humArr = hours.map(h => h.humidity)
  return { timeArr, tempArr, windArr, bearings, textArr, rainP, snowP, precip, humArr }
}

export default {
  name: 'FutureForecast',
  props: ['loading', 'weather', 'metric', 'serious', 'isDay'],
  components: { PeriodBlock },
  computed: {
    periods() {
      const { weather, serious } = this;
      if (!weather) return [];
      const periods = []
      const delta = serious ? 3 : 6
      for (let i = 0; i < weather.length; i += delta) {
        periods.push(combineHours(weather.slice(i, i + delta), this.metric))
      }
      return periods;
    },
  },
};
</script>
