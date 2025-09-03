const number = [1, 2, 3, 4, 5, 6];
const evenNumbers = number.filter((num) => num % 2 === 0);
const squares = evenNumbers.map((num) => num * num);
const sumOfSquares = squares.reduce((acc, val) => acc + val, 0);
console.log("all numbers", number);
console.log("even number", evenNumbers);
console.log("squares", squares);
console.log("sum of squares", sumOfSquares);
