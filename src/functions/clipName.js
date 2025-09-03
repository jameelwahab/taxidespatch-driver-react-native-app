const clipName = (txt = undefined) => {
  if (txt == undefined || typeof txt != 'string' || txt == '') return '';
  txt = txt.split(' ');
  if (txt.length == 1) txt = txt[0][0] + txt[0][1];
  else txt = txt[0][0] + txt[1][0];
  return txt.toUpperCase();
};

export default clipName;
