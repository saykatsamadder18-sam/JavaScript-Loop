// 1. for loop (Any)
//  for (let a = 1; a <= 10; a ++){
//      console.log(a)
// }

// 2. while Loop (Any)
//  let i = 1;

//  while (i <= 5) {
//      console.log(i);
//      i++;
//     }

// 3. do...while Loop (Any)
// let i = 1;

// do {
//     console.log(i);
//     i++;
// } while (i <= 5);

// 4. for...of Loop (Arrays, Strings, Iterables)
// let fruits = ["Apple", "Banana", "Orange"];

// for (let a of fruits) {
//     console.log(a);
// }

// 5. for...in Loop (Objects)
// let student = {
//     name: "Rifat",
//     age: 22,
//     city: "Dhaka"
// };

// for (let a in student) {
//     console.log(a, "=", student[a]);
// }

// 6. forEach() Method   (Arrays)
// let numbers = [10, 20, 30];

// console.log(numbers[1]) // to check index values


// numbers.forEach(function(a) {
//     console.log(a);
// });

// 7. map() Method (Array)
// let numbers = [1, 2, 3];

// let double = numbers.map(a => a * 3);

// console.log(double);

// // example two
let names = ["Rifat", "Tanim", "Rahim"];

let result = names.map(name => "MD. " + name);

console.log(result);