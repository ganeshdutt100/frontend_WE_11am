// // nested
// let a = -5;
// if (a >= 0) {
//   if (a == 0) {
//     console.log("a is Zero");
//   } else {
//     console.log("a is positive");
//   }
// } else {
//   console.log("a is negative");
// }
let a = 45;
let op = "/";
let b = 78;
// switch
// let day = 1;

switch (op) {
  case "+":
    console.log(a + b);
    break;
  case "-":
    console.log(a - b);
    break;
  case "*":
    console.log(a * b);
    break;
  case "/":
    console.log(a / b);
    break;

  default:
    console.log("invalid");
}
