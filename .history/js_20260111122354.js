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


// greet(); // ?
// function greet() { console.log('Hi'); }
// const sayHi = function() { console.log('Hello'); };
// // sayHi(); // ?