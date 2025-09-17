
const formatDistance = (meters) => {
  if (meters > 999) {
    return (meters / 1000).toFixed(1) + ' km';
  }
  return meters + ' m';
};

export default formatDistance