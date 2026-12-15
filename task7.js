{
  let salaries = {
    John: 100,
    Bill: 300,
    Mike: 250,
  };

  const values = Object.values(salaries);
  const average = values.length
    ? values.reduce((sum, val) => sum + val, 0) / values.length
    : 0;

  console.log(average); // 216.66666666666666
}

{
  let salaries = {
    Cris: 150,
    Brain: 600,
    John: 300,
    Steve: 400,
    Bill: 50,
  };

  const values = Object.values(salaries);
  const average = values.length
    ? values.reduce((sum, val) => sum + val, 0) / values.length
    : 0;

  console.log(average); // 300
}

