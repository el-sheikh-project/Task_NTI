//  semantic elements


// Box Model
// setTimeout 
// setInterval


const obj = {
  name: 'Test',
  reg: function() { console.log(this.name); },
  arrow: () => console.log(this.name)
};
obj.reg(); obj.arrow();

// Function Declarations vs Expressions
// greet(); // ?
// function greet() { console.log('Hi'); }
// const sayHi = function() { console.log('Hello'); };
// // sayHi(); // ?


// const a = {}; const b = {}; console.log(a === b); // false

const a = {}; 
const b = a;  // b يشير لنفس الذاكرة
console.log(a === b); // true