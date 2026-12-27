// let fun = (name) => {
//   console.log("Hello : ", name);
// };
// fun("JavaScript");
// fun.call(null, "JS");

// (a(10), b(5), c = (temp));
// name  = "kljvghj"
// age = 87
// course =  "python fullstack "

let empFun = function (id, name) {
  this.id = id;
  this.name = name;
};

let pEmp = function (id, name) {
  empFun.call(this, id, name);
};
let tEmp = function (id, name) {
  empFun.call(this, id, name);
};

let pEmp1 = new pEmp(1, "HTML");
let tEmp1 = new tEmp(1.1, "Node");

console.log(pEmp1.id, " :  ", pEmp1.name);
console.log(tEmp1.id, " :  ", tEmp1.name);
