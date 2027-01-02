// let obj1 = {
//   name: "react",
//   fees: "30k",
// };
// let obj2 = {
//   name: "node",
//   course: "backend ",
// };
//
// let output = Object.assign(obj1, obj2);
// console.log(output);

// let objPrototype = {
//   greet: function () {
//     console.log("Hello ");
//   },
// };
//
// const obj = Object.create(objPrototype);
// obj.name = "JavaScript";
// obj.course = "Fullstack";
// obj.fee = "25k";
// objPrototype.greet();
// console.log();

// console.log(obj.name);
// obj.greet();

// for (let key in obj) {
//   console.log(key, " : ", obj[key]);
// }

let obj = {
  name: "JavaScript",
  age: 25,
  course: "Fullstack",
  fee: "25k",
};

const objKeys = Object.keys(obj);
const objValues = Object.values(obj);
const objEntries = Object.entries(obj);

console.log(objKeys);
console.log(objValues);
console.log(objEntries);

// const objFreez = Object.freeze(obj);
// const objIsFrozen = Object.isFrozen(obj);
// const objSeal = Object.seal(obj);
// const objIsSealed = Object.isSealed(obj);

// obj.batchTime = "12pm";

// console.log(obj.batchTime);
// console.log(objIsSealed);
// console.log(Object.isExtensible(obj));
//
// console.log(Object.is(5, 6));
// console.log(Object.is({}, {}));
// console.log(Object.is([], []));
