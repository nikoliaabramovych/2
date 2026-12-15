import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const arr = [];

arr[0] = 42;
arr[1] = "hello";
arr[2] = true;
arr[3] = null;

console.log("Кількість елементів:", arr.length);

const rl = readline.createInterface({ input, output });
const userValue = await rl.question("Введіть будь-яке значення: ");
rl.close();

arr[4] = userValue;

console.log("П'ятий елемент масиву:", arr[4]);

