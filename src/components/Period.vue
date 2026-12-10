<template>
  <div
    v-if="dayBreak"
    class="new-day"
  >
    <span :class="isDay ? 'day' : 'night'">
      {{ dayBreak }}
    </span>
  </div>
  <div
    class="period"
    :class="periodDay ? 'day' : 'night'"
  >
    <span class="name">
      {{ timePeriod }}
    </span>
    <div class="hi-lo">
      <span class="hot">
        {{ Math.max(...period.tempArr) }}
      </span>
      <span class="cold">
        {{ Math.min(...period.tempArr) }}
      </span>
    </div>
    <span class="condition">
      {{ period.textArr[0] }}
    </span>
    <span v-if="period.precip > 0" class="rain smaller">
      {{ Math.round(period.precip * 100) / 100 }}{{ metric ? 'mm' : 'in' }}
    </span>
    <div style="clear:both;"></div>
    <span class="hum" v-if="serious">
      {{ Math.max(...period.humArr) }}%
    </span>
    <span v-if="serious" class="wind">
      <span class="dir smaller">{{ Math.min(...period.windArr) }}~</span>
      {{ Math.max(...period.windArr) }}
      <span class="smaller">{{ metric? 'km' : 'mi' }}</span>
    </span>
  </div>
</template>

<script>
import helperMethods from '../helper/methods'
const { getLocalHour, getLocalWeekday } = helperMethods;
const newDayOffset = 3;

export default {
  name: 'PeriodBlock',
  props: {
    period: Object,
    location: Object,
    serious: Boolean,
    isDay: Boolean,
    metric: Boolean,
  },
  computed: {
    startTime() {
      return this.period.timeArr[0]
    },
    startHour() {
      const date = this.startTime
      const timeZone = this.location.tz_id
      return getLocalHour(date, timeZone)
    },
    endTime() {
      return this.period.timeArr[this.period.timeArr.length - 1]
    },
    endHour() {
      const date = this.endTime
      const timeZone = this.location.tz_id
      return getLocalHour(date, timeZone)
    },
    periodDay() {
      const { timeArr } = this.period
      const mid = timeArr[Math.round(timeArr.length / 2) - 1]
      const timeZone = this.location.tz_id
      const midHr = getLocalHour(mid, timeZone)
      return midHr > 6 && midHr < 18;
    },
    timePeriod() {
      const hour = this.startHour;
      if (hour === 0) return 'Midnight';
      if (hour < 4) return (this.serious) ? 'Predawn' : 'Midnight';
      const names = 'Dawn Morning Miday Afternoon Evening Night Midnight Midnight'.split(' ');
      let index = Math.floor((hour - 4) / 3);
      if (!this.serious && index % 2 === 0) {
        index += 1;
      }
      return names[index];
    },
    dayBreak() {
      const { startHour } = this
      const periodN = this.period.timeArr.length
      if (startHour < newDayOffset || startHour >= periodN + newDayOffset) return false;
      return getLocalWeekday(this.endTime, this.location.tz_id)
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../sass/mixins';

.period {
  width: 100%;
  min-height: 68px;
  padding: 16px;
  margin-bottom: 8px;
  font-size: 28px;
  line-height: 36px;
  span {
    display: inline-block;
  }
  .name {
    width: 148px;
    float: left;
  }
  .hi-lo {
    float: right;
    width: 128px;
    text-align: right;
    @include medium() {
      float: left;
      text-align: left;
    }
    span {
      width: 1.2em;
      margin-left: 8px;
      @include medium() {
        margin-left: 0;
        margin-right: 8px;
      }
    }
    .hot { color: #ed1c24; }
    .cold { color: #00a1e0; }
  }
  .condition {
    display: inline-block;
    @include medium() {
      float: right;
    }
  }
  .rain {
    margin-top: 4px;
    margin: 0 4px;
    @include medium() {
      margin-top: 4px;
      float: right;
    }
  }
  .wind {
    float: right;
    width: auto;
    @include medium() {
      text-align: right;
    }
  }
  .hum {
    display: inline-block;
    width: auto;
    text-align: left;
    @include medium() {
      width: 50%;
      padding-left: 148px;
    }
  }
  .smaller {
    font-size: 20px;
  }
}
.new-day {
  position: relative;
  clear: both;
  margin: 1em 0 0;
  font-size: 1em;
  span {
    display: inline-block;
    padding: 0.75rem 1rem 0.5rem 0.5rem;
  }
}
&.night{
  .new-day {
    top: 22px;
  }
}
</style>
