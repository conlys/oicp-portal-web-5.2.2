export function generateRecent24Hours(length = 2) {
  const now = new Date();
  const times = [];
  for (let i = 0; i < 24 / length; i++) {
    let time = new Date(now);
    time.setHours(now.getHours() - i * length);
    time.setMinutes(0);
    time.setSeconds(0);
    times.push(time.toISOString().slice(11, 16));
  }
  return times.reverse();
}
export function getRandomNumber(length, dig = 4901) {
  let array: number[] = [];
  for (let i = 0; i < length; i++) {
    const num = Math.floor(Math.random() * dig) + 100;
    array.push(num);
  }
  return array;
}
