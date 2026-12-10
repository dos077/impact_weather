<template>
  <section
    class="location"
    :class="{ 'day': isDay, 'night': !isDay }"
  >
    <div class="place">
      <button
        :color="btnColor"
        class="btn-search"
        v-on:click="$emit('searchOn')"
        :class="{ 'day': isDay, 'night': !isDay }"
      >
        🔍
      </button>
      <span>
        <div class="city">
          {{ location ? location.name : 'Click to Search' }}
        </div>
      </span>
    </div>
    <div class="time">
      <span>{{ date }}</span>
    </div>
  </section>
</template>

<script>
import methods from '../helper/methods'

export default {
  name: 'LocationBar',
  props: ['searching', 'location', 'current', 'isDay', 'metric'],
  computed: {
    date() {
      if (!this.current) return '';
      const { time } = this.current
      return methods.getLocalDate(time, this.location.tz_id)
      /* const dateArr = time.toDateString().split(' ')
      let hr = time.getHours();
      if (!this.metric && hr > 12) hr -= 12;
      const min = time.getMinutes();
      const minStr = min.toString().padStart(2, '0')
      return `${dateArr[1]} ${dateArr[2]}, ${hr}:${minStr}`; */
    },
    btnColor() {
      return (this.isDay) ? '#373832' : '#dbd5d2';
    },
  },
};
</script>

<style lang="scss" scoped>
  @import '../sass/mixins';

  .btn-search {
    height: 48px;
    width: 48px;
    border: 2px solid;
    border-radius: 50%;
    margin-right: 8px;
    margin-top: -5px;
    font-size: 0.8em;
    background-color: rgba(0, 0, 0, 0)
  }
  .location {
    position: relative;
    z-index: 1;
    height: 100%;
    padding-top: 104px;
    margin: 0 auto;
    font-size: 28px;
    line-height: 44px;
    background-color: rgba(0, 0, 0, 0);
    border-bottom: 4px solid;
    @include medium() {
      padding-top: 44px;
    }
    .place {
      float: left;
      height: 44px;
      span {
        display: inline-block;
        position: relative;
        overflow: visible;
        @include medium() { margin-left: 8px; }
      }
      .city {
        display: block;
        position: absolute;
        width: 208px;
        left: 4px;
        bottom: -4px;
        line-height: 28px;
        @include medium() {
          width: 480px;
        }
      }
      .country {
        display: none;
        @include medium() { display: inline-block; }
      }
    }
    .time {
      position: absolute;
      right: 0;
      bottom: 8px;
      width: 88px;
      font-size: 20px;
      line-height: 24px;
      text-align: right;
      @include medium() {
        bottom: 16px;
        width: 208px;
        margin-top: 4px;
        font-size: 28px;
        line-height: 44px;
      }
    }
  }
</style>
