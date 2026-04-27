//INSTALLED PROMPT_SYNC IN THE NODE AND
//require(prompt-sync) in this file is to import prompt-sync and converting it to a function
//require("prompt-sync")() to use it in the program

//NUMBER GUESSING GAME
// const max = 100;
// const min = 1;
// const random_num = Math.floor(Math.random() * (max - min + 1)) + min;
// while (true) {
//   let num = prompt("MAKE THE GUESS-");
//   let guess_num = Number(num);
//   if (guess_num < random_num) {
//     console.log("Your guess is too low!!");
//   } else if (guess_num > random_num) {
//     console.log("Your guess is too high!");
//   } else {
//     console.log(
//       `Congrats! your guess is correct.Random number is ${random_num}`,
//     );
//     break;
//   }
// }

//SIMPLE STUDENT GRADE CALCULATOR
// const Kannada = Number(prompt("Marks of kannada="));
// const English = Number(prompt("Marks of english="));
// const Hindi = Number(prompt("Marks of hindi="));
// const Maths = Number(prompt("Marks of maths="));
// const Science = Number(prompt("Marks of science="));
// const Social = Number(prompt("Marks of social="));
// let total_marks = Kannada + English + Hindi + Maths + Science + Social;
// const number_of_sub = 6;
// let avg = total_marks / number_of_sub;
// if (avg >= 90) {
//   console.log("Grade A");
// } else if (avg >= 80) {
//   console.log("Grade B");
// } else if (avg >= 70) {
//   console.log("Grade C");
// } else if (avg >= 60) {
//   console.log("Grade D");
// } else {
//   console.log("Grade F");
// }
// console.log(avg >= 35 ? "pass" : "fail");

//STUDENT MARKS MANAGER
// marks = [98, 97, 92, 94, 80];
// marks.push(100);
// console.log(marks);
// marks.pop(94);
// console.log(marks);
// marks.sort();
// console.log(marks);
// marks.shift();
// console.log(marks);
// marks.unshift(98);
// console.log(marks);

name = "namrutha   ";

trimming = name.trim();
console.log(trimming);

lowercase = name.toLowerCase();
console.log(lowercase);

name.replace("namrutha   ", "namnam");
console.log(name);

include = name.includes("r");
console.log(include);

start = name.startsWith("n");
console.log(start);

sliced = name.slice(1, 5);
console.log(sliced);
