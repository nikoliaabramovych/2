function digitSum(k) {
  const num = Math.abs(Math.trunc(k));
  if (num < 10) {
    return num;
  }
  return (num % 10) + digitSum((num - (num % 10)) / 10);
}

console.log(digitSum(1234)); // 10

