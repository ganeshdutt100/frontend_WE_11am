// let fun = (name) => {
//   console.log("Hello : ", name);
// };
// fun("JavaScript");
// fun.call(null, "JS");

// (a(10), b(5), c = (temp));
// name  = "kljvghj"
// age = 87
// course =  "python fullstack "

// let empFun = function (id, name) {
//   this.id = id;
//   this.name = name;
// };
//
// let pEmp = function (id, name) {
//   empFun.call(this, id, name);
// };
// let tEmp = function (id, name) {
//   empFun.call(this, id, name);
// };
//
// let pEmp1 = new pEmp(1, "HTML");
// let tEmp1 = new tEmp(1.1, "Node");
//
// console.log(pEmp1.id, " :  ", pEmp1.name);
// console.log(tEmp1.id, " :  ", tEmp1.name);

// let arr = [12, 34, 56, 78, 65, 43, 22];
// apply = apply(this, [array]);
// let maxValue = Math.max.apply(this, arr);
// console.log(maxValue);
//
// let minValue = Math.min.apply(this, arr);
// console.log(minValue);

// function fun(name, age) {
//   console.log(name, age);
// }
// fun.apply(null, ["js", 34]);

// let obj1 = {
//   name: "react",
//   getName: function () {
//     return this.name;
//   },
// };
//
// let obj2 = {
//   name: "node",
// };
//
// let a = obj1.getName;
// let b = a.bind(obj2);
// console.log(b());
// // console.log(a);

// let a = 56;
// let output = a.toString();
//
// console.log(typeof output);
