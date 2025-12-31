//* EX2 + EX3

let numbers = [1, 50, 2, 32, 7, 19, 253]; //364

let sum = 0;

for (let number of numbers) {
  sum += number;
}

console.log(`The sum of the numbers in the array is: ${sum}`);
console.log(`The average of the numbers in the array is: ${sum / numbers.length}`);
