export default {
  showDir: ({ bearing }) => {
    if (bearing > 22 && bearing < 67) return 'NE';
    if (bearing > 66 && bearing < 112) return 'E';
    if (bearing > 111 && bearing < 157) return 'SE';
    if (bearing > 156 && bearing < 202) return 'S';
    if (bearing > 201 && bearing < 247) return 'SW';
    if (bearing > 246 && bearing < 292) return 'W';
    if (bearing > 291 && bearing < 337) return 'NW';
    return 'N'
  },
  showWind: ({ kph, mph }, metric) => {
    if (metric) return `${kph}kph`;
    return `${mph}mph`;
  }
};