function deg2rad(val) {
  return val * (Math.PI / 180);
}

export default function distanceCalculate(lat1, lng1, lat2, lng2) {
  let R = 6371; // km

  var dLat = deg2rad(lat2 - lat1); // deg2rad below
  var dLon = deg2rad(lng2 - lng1);

  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  var d = Math.trunc(R * c * 1000); // Distance in meter

  return d;
}
