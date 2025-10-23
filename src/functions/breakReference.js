const breakReference = value => {
  return JSON.parse(JSON.stringify(value));
};

export default breakReference;
